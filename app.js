(() => {
  const $ = (selector, root=document) => root.querySelector(selector);
  const $$ = (selector, root=document) => [...root.querySelectorAll(selector)];
  const esc = value => String(value ?? '').replace(/[&<>"']/g, char => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[char]));
  const normalized = value => String(value ?? '').normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLocaleLowerCase('tr').replace(/[^a-z0-9]/g,'');
  const POINTS = [10, 9, 6, 3];
  const TURN_SECONDS = 20;
  const CUSTOM_KEY = 'kariyer-avi-custom-profiles-v1';
  const MATCH_SIZE_KEY = 'kariyer-avi-match-size-v1';
  const PLAYER_COUNT_KEY = 'kariyer-avi-player-count-v1';
  const HIGH_SCORES_KEY = 'futbolcu-tahmin-high-scores-v1';
  const LANGUAGE_KEY = 'futbolcu-tahmin-language-v1';
  const excludedNames = new Set((window.PLAYER_EXCLUDED_NAMES||[]).map(normalized));
  const adminRatings = new Map(Object.entries(window.PLAYER_ADMIN_RATINGS||{}).map(([name,rating])=>[normalized(name),rating]));

  let language = localStorage.getItem(LANGUAGE_KEY)==='en'?'en':'tr';
  let savedProfiles = readSaved();
  let previousId = null;
  let match = null;
  let roundTimerInterval = null;
  let soundEngine = null;
  let failureAudioBuffer = null;
  let failureAudioPromise = null;
  function getSoundEngine(){
    if(!soundEngine){const AudioContext=window.AudioContext||window.webkitAudioContext;if(!AudioContext)return null;soundEngine=new AudioContext();}
    if(soundEngine.state==='suspended')soundEngine.resume().catch(()=>{});
    return soundEngine;
  }
  function loadFailureAudio(){
    if(failureAudioPromise)return failureAudioPromise;
    const audio=getSoundEngine();if(!audio)return Promise.resolve(null);
    failureAudioPromise=fetch(new URL('sounds/failure-yoo-3s.wav',document.baseURI))
      .then(response=>{if(!response.ok)throw new Error('Failure sound could not load');return response.arrayBuffer();})
      .then(data=>audio.decodeAudioData(data))
      .then(buffer=>(failureAudioBuffer=buffer))
      .catch(()=>null);
    return failureAudioPromise;
  }
  function playCountdownBeep(secondsLeft){
    const audio=getSoundEngine();if(!audio)return;
    const oscillator=audio.createOscillator(),gain=audio.createGain(),now=audio.currentTime;
    oscillator.type='square';oscillator.frequency.setValueAtTime(secondsLeft<=1?1040:secondsLeft<=3?880:740,now);
    gain.gain.setValueAtTime(.001,now);gain.gain.exponentialRampToValueAtTime(.12,now+.006);gain.gain.exponentialRampToValueAtTime(.001,now+.11);
    oscillator.connect(gain);gain.connect(audio.destination);oscillator.start(now);oscillator.stop(now+.12);
  }
  function playSuccessTone(clueNumber){
    const audio=getSoundEngine();if(!audio)return;
    const tones=[
      {notes:[783.99,1046.5],gain:.18,step:.18,duration:.48},
      {notes:[783.99,1046.5],gain:.15,step:.15,duration:.39},
      {notes:[783.99,1046.5],gain:.12,step:.12,duration:.31},
      {notes:[783.99,1046.5],gain:.09,step:.1,duration:.23}
    ][Math.min(4,Math.max(1,clueNumber))-1];
    const start=audio.currentTime+.015;
    tones.notes.forEach((frequency,index)=>{
      const oscillator=audio.createOscillator(),gain=audio.createGain(),at=start+index*tones.step;
      oscillator.type='sine';oscillator.frequency.setValueAtTime(frequency,at);
      gain.gain.setValueAtTime(.0001,at);gain.gain.exponentialRampToValueAtTime(tones.gain,at+.012);gain.gain.exponentialRampToValueAtTime(.0001,at+tones.duration);
      oscillator.connect(gain);gain.connect(audio.destination);oscillator.start(at);oscillator.stop(at+tones.duration+.01);
      const overtone=audio.createOscillator(),overtoneGain=audio.createGain();overtone.type='sine';overtone.frequency.setValueAtTime(frequency*2,at);overtoneGain.gain.setValueAtTime(.0001,at);overtoneGain.gain.exponentialRampToValueAtTime(tones.gain*.16,at+.01);overtoneGain.gain.exponentialRampToValueAtTime(.0001,at+tones.duration*.72);overtone.connect(overtoneGain);overtoneGain.connect(audio.destination);overtone.start(at);overtone.stop(at+tones.duration+.01);
    });
  }
  function playFailureTone(){
    const audio=getSoundEngine();if(!audio)return;
    const play=buffer=>{
      if(!buffer)return;
      if(audio.state==='suspended')audio.resume().catch(()=>{});
      const source=audio.createBufferSource(),gain=audio.createGain();source.buffer=buffer;gain.gain.value=.88;source.connect(gain);gain.connect(audio.destination);source.start();
    };
    if(failureAudioBuffer)play(failureAudioBuffer);else loadFailureAudio().then(play);
  }
  function playReaction(text,interrupt=true,rate=.88){
    if(!('speechSynthesis'in window)||!window.SpeechSynthesisUtterance)return;
    if(interrupt)window.speechSynthesis.cancel();
    const voice=new SpeechSynthesisUtterance(text);voice.lang=language==='en'?'en-US':'tr-TR';voice.rate=rate;voice.pitch=.82;voice.volume=.8;
    const preferred=window.speechSynthesis.getVoices().find(item=>item.lang.toLowerCase().startsWith(language==='en'?'en':'tr'));if(preferred)voice.voice=preferred;
    window.speechSynthesis.speak(voice);
  }
  function queueReaction(text,delay,rate=.88){
    if(!('speechSynthesis'in window)||!window.SpeechSynthesisUtterance)return;
    const speech=window.speechSynthesis;speech.cancel();
    const voice=new SpeechSynthesisUtterance(text);voice.lang=language==='en'?'en-US':'tr-TR';voice.rate=rate;voice.pitch=.82;voice.volume=.8;
    const preferred=speech.getVoices().find(item=>item.lang.toLowerCase().startsWith(language==='en'?'en':'tr'));if(preferred)voice.voice=preferred;
    speech.speak(voice);speech.pause();window.setTimeout(()=>speech.resume(),delay);
  }
  function announceTurn(name){playReaction(language==='en'?`${name}'s turn.`:`Sıradaki oyuncu ${name}.`,false);}
  const messages={
    tr:{player:'Oyuncu',round:'TUR {n} / {total}',clue:'İPUCU {n}',guessPlaceholder:'Oyuncunun adını yaz…',timeLeft:'Kalan süre',correctTitle:'{name} doğru bildi!',correctCopy:'{score} puan kazandı.{bonus}',bonusCopy:' Rating bonusu: ×{multiplier}.',wrong:'“{guess}” doğru değil.',nextTurn:'Şimdi sıra {name}’de.',passed:'{name} pas geçti.',hintOpened:'Ek ipucu açıldı. Bu tahmin hakkı {score} puan.',allWrongTitle:'Bu turda doğru tahmin çıkmadı.',allWrongCopy:'Tur 0 puanla tamamlandı.',timeUpTitle:'Süre doldu!',timeUpCopy:'Son tahmin hakkının 20 saniyesi doldu. Tur 0 puanla tamamlandı.',turnTimeUp:'Süren doldu.',guess:'Tahmin et',requestHint:'Ek ipucu iste <span>−{score} puan</span>',pass:'Pas ver <span>→</span>',next:'Sonraki futbolcu <span>→</span>',showResult:'Maç sonucunu gör',matchComplete:'MAÇ TAMAMLANDI',matchFinished:'Maç tamamlandı',finalResult:'Final skoru',draw:'Maç berabere bitti.',won:'{name} maçı kazandı.',restart:'Yeni maç başlat <span>↻</span>',endMatch:'Maçı bitir',newMatch:'Yeni maç',hintLabel:'İPUCU {n}',position:'Mevki',article:'Oyuncu maddesi',guessCount:'eşleşme',guessMore:'eşleşme · daha fazla sonuç için birkaç harf daha yaz',poolStats:'Havuzda {total} oyuncu profili var. {open} profilde kariyer dönemi kaynakta halen açık görünüyor; bu sayı aktiflik için yaklaşık bir işarettir. Kulüp geçmişleri Wikidata ve OpenFootballBase açık verilerinden geliyor.',highScoreDate:{locale:'tr-TR'}},
    en:{player:'Player',round:'ROUND {n} / {total}',clue:'CLUE {n}',guessPlaceholder:'Type the player’s name…',timeLeft:'Time left',correctTitle:'{name} guessed correctly!',correctCopy:'Scored {score} points.{bonus}',bonusCopy:' Rating bonus: ×{multiplier}.',wrong:'“{guess}” is not correct.',nextTurn:'It’s {name}’s turn.',passed:'{name} passed.',hintOpened:'Extra clue revealed. This guess is now worth {score} points.',allWrongTitle:'Nobody guessed correctly this round.',allWrongCopy:'The round ends with 0 points.',timeUpTitle:'Time is up!',timeUpCopy:'The final 20-second guess window expired. The round ends with 0 points.',turnTimeUp:'Time expired.',guess:'Guess',requestHint:'Request a clue <span>−{score} points</span>',pass:'Pass <span>→</span>',next:'Next player <span>→</span>',showResult:'Show match results',matchComplete:'MATCH COMPLETE',matchFinished:'Match complete',finalResult:'Final score',draw:'The match is a draw.',won:'{name} wins the match.',restart:'Start a new match <span>↻</span>',endMatch:'End match',newMatch:'New match',hintLabel:'CLUE {n}',position:'Position',article:'Player profile',guessCount:'match',guessMore:'matches · type a few more letters to narrow it down',poolStats:'The pool has {total} player profiles. {open} profiles have an open career spell in the source data; this is only a rough indicator of activity. Club histories come from Wikidata and OpenFootballBase.',highScoreDate:{locale:'en-GB'}}
  };
  const countryEnglish={'Türkiye':'Türkiye','İspanya':'Spain','İtalya':'Italy','Fransa':'France','Almanya':'Germany','İngiltere':'England','Portekiz':'Portugal','Hollanda':'Netherlands','Arjantin':'Argentina','Brezilya':'Brazil','Mısır':'Egypt','Fildişi Sahili':'Ivory Coast','Sırbistan':'Serbia','Hırvatistan':'Croatia','Japonya':'Japan','Güney Kore':'South Korea','İran':'Iran','Avustralya':'Australia','Gana':'Ghana','Nijerya':'Nigeria','Senegal':'Senegal','Kamerun':'Cameroon','Fas':'Morocco','Belçika':'Belgium','İsviçre':'Switzerland','Avusturya':'Austria','İskoçya':'Scotland','Galler':'Wales','İrlanda':'Ireland','Amerika Birleşik Devletleri':'United States','Meksika':'Mexico','Şili':'Chile','Kolombiya':'Colombia','Uruguay':'Uruguay','Fildişi Kıyısı':'Ivory Coast'};
  const countryName=value=>language==='en'?(countryEnglish[value]||value):value;
  function letterClues(profile,count){
    const words=String(profile.name||'').trim().split(/\s+/).filter(Boolean);
    const first=Array.from(words[0]||''),last=Array.from(words.slice(1).join(' '));
    const clues=[];
    if(first.length)clues.push(language==='en'?`The first name starts with ${first[0]}.`:`Adının ilk harfi: ${first[0]}.`);
    if(last.length)clues.push(language==='en'?`The surname starts with ${last[0]}.`:`Soyadının ilk harfi: ${last[0]}.`);
    return clues.slice(0,count);
  }
  const TURKISH_BIG_FOUR=['fenerbahce','galatasaray','besiktas','trabzonspor'];
  const playedForTurkishBigFour=profile=>(profile.turkeyClubs||[]).some(club=>TURKISH_BIG_FOUR.some(team=>normalized(club).includes(team)));
  function addEasyTurkeyClue(clues,profile){
    if(match?.difficulty!=='easy'||!profile.playedInTurkey)return clues;
    const isStarOutsideBigFour=Number(profile.adminRating)===8&&!playedForTurkishBigFour(profile);
    if(!isStarOutsideBigFour&&profile.turkeyClubs?.some(club=>normalized(clues[0]||'').includes(normalized(club))))return clues;
    const clue=isStarOutsideBigFour
      ?(language==='en'?"This player also played in Türkiye, but not for any of the Big Four.":"Türkiye'de de oynadı ama 4 büyüklerde oynamadı.")
      :(language==='en'?'This player played for a club in Türkiye.':'Bu futbolcu Türkiye\'de bir kulüpte oynadı.');
    if(!normalized(clues[0]||'').includes(normalized(clue)))clues[0]=`${clue} ${clues[0]||''}`.trim();
    return clues;
  }
  function getClues(profile){
    let clues;
    if(language!=='en'){
      clues=[...(profile.clues||[])];
      addEasyTurkeyClue(clues,profile);
    }else{
      const career=profile.career?.length?profile.career:(profile.clubs||[]).map(item=>typeof item==='string'?{name:item}:item);
      const nameOf=row=>row?.name||row?.club||'';
      const first=nameOf(career[0]),second=nameOf(career[1]);
      const birthplace=profile.clueFacts?.find(f=>f.kind==='birthplace')?.place||profile.birthPlace||'';
      const place=birthplace?birthplace.split(',').map(s=>s.trim()).map(countryName).join(', '):'';
      const clubs=[...new Set(career.map(nameOf).filter(Boolean))];
      const third=career[Math.max(1,Math.floor(career.length/2))]||career[career.length-1];
      const years=row=>row?.startYear&&row?.endYear&&row.startYear!==row.endYear?` between ${row.startYear} and ${row.endYear}`:row?.startYear?` from ${row.startYear}`:'';
      clues=[];
      if(first)clues.push(`${profile.country?`This ${countryName(profile.country)} footballer`: 'This footballer'} played for ${first}.`);
      if(second)clues.push(`${place?`Born in ${place}, this player also`: 'This player also'} played for ${second}.`);
      if(third&&nameOf(third))clues.push(`The player also represented ${nameOf(third)}${years(third)}.`);
      clues.push(clubs.length?`Career clubs: ${clubs.join(', ')}.`:'The player has played for several clubs.');
      while(clues.length<4)clues.splice(clues.length-1,0,clues[0]||'This player has a professional football career.');
      clues=clues.slice(0,4);
      addEasyTurkeyClue(clues,profile);
    }
    if(match&&match.names.length>2)clues.push(...letterClues(profile,2));
    return clues;
  }
  const staticEnglish={
    '.brand strong':'Football Guessing Game','.brand small':'A family football guessing game','.prototype-label':'PLAYABLE PROTOTYPE',
    '.intro-row .eyebrow':'GUESS THE PLAYER FROM THEIR CLUBS','.intro-row h1':'Know the career. <em>Guess the player.</em>','.intro-copy':'Clues start hard and get easier. Guess early to score more.',
    'nav.tabs':'Game sections','button[data-tab="match"]':'<span>01</span> Match','button[data-tab="rules"]':'<span>02</span> Rules','button[data-tab="records"]':'<span>03</span> High scores',
    '.setup-card .section-heading .eyebrow':'SET UP A MATCH','.setup-card h2':'Who is playing?','#playerCountLabel':'Players','#roundCountLabel':'Rounds',
    '#roundCount option[value="5"]':'5 rounds · quick match','#roundCount option[value="10"]':'10 rounds · full match',
    '#difficultyLabel':'Game mode','#difficulty option[value="normal"]':'Normal','#difficulty option[value="easy"]':'Easy',
    '#retiredLimitNote':'Players whose last recorded club spell ended in 2020 or earlier count as retired: at most 1 in 5 rounds and 2 in 10 rounds.','#timerNote':'Each guess opportunity has 20 seconds. The timer resets when a clue appears or the turn changes.',
    '#multiPlayerRuleNote':'3 kişide puan 25’ten, 4 kişide 22’den başlar. Pas/yanlış 1, ek ipucu 2 puan düşürür; puan sıfırlanınca tur biter. İlk dört tahmin hakkından sonra ad ve soyad harf ipuçları açılır.','#twoPlayerRuleEyebrow':'2 PLAYERS · 4 GUESS CHANCES','#multiPlayerRuleCopy':'The score starts at 25 with 3 players and 22 with 4. Passing or a wrong answer costs 1 point; an extra clue costs 2. The round ends at 0. First-name and surname initial clues unlock after the first four guess chances.',
    '#startMatch':'Start match <span>→</span>','#quickRules':'20 seconds per guess · Pass/wrong −1 · Extra clue −2','.setup-details summary':'Full rules and pool info','#scoringNote':'The first clue is free. Each extra clue reduces that guess’s points.',
    '.how-card .eyebrow':'HOW TO PLAY','.how-card h3':'More clues,<br>fewer points.','.how-card > p:not(.eyebrow)':'Pass or guess. Turns rotate between players, and the first player changes with each new footballer.','button[data-open-tab="rules"]':'See the scoring table <span>↗</span>','#openRecords':'View records <span>↗</span>','#returnFromRules':'Back to match <span>→</span>','#returnFromRecords':'Back to match <span>→</span>',
    '.game-topline .eyebrow':'WHO IS THIS PLAYER?','#turnEyebrow':'YOUR TURN','.points-bubble small':'POINTS','#guessFieldLabel':'Your guess','#guessSubmit':'Guess','#matchScoreEyebrow':'MATCH SCORE','#matchScoreHeading':'Scoreboard','#scoreStepsHeading':'POINT VALUES','#bonusNote':'Rating 1–4: flashing star and ×5 bonus. Rating 5: steady star and ×2 bonus. The multiplier applies after the clue penalty.',
    '#rulesTab .lab-intro .eyebrow':'GAME PLAN v0.1','#rulesTab .lab-intro h2':'Rules and rating scale','#rulesTab .lab-intro > p':'A player’s rating represents familiarity. Round points depend on when they are guessed.',
    '#highScoreEyebrow':'MATCH HISTORY','#highScoreHeading':'Top scores','#highScoreDescription':'Each player’s score and match completion time are saved when a match ends. Scores are stored in this browser.','#highScorePlayerHead':'Player','#highScorePointsHead':'Points','#highScoreTimeHead':'Match completed','#highScoreEmpty':'No completed matches yet. Scores will appear here after the first match.',
    'footer .data-attribution':'Data: <a href="https://github.com/florentfougeres/OpenFootballBase-Data" target="_blank" rel="noreferrer">OpenFootballBase</a> · Wikipedia contributors, <a href="https://creativecommons.org/licenses/by-sa/4.0/" target="_blank" rel="noreferrer">CC BY-SA 4.0</a> · <a href="https://www.wikidata.org/wiki/Wikidata:Licensing" target="_blank" rel="noreferrer">Wikidata CC0</a> · <a href="https://github.com/openfootball" target="_blank" rel="noreferrer">OpenFootball CC0</a> · <a href="https://www.ea.com/games/ea-sports-fc/ratings" target="_blank" rel="noreferrer">EA FC player ratings (admin reference)</a>'
  };
  function t(key,vars={}){return (messages[language][key]||messages.tr[key]||key).replace(/\{(\w+)\}/g,(_,name)=>String(vars[name]??''));}
  function setStaticCopy(selector,english){const el=$(selector);if(!el)return;if(el.dataset.originalHtml===undefined)el.dataset.originalHtml=el.innerHTML;el.innerHTML=language==='en'?english:el.dataset.originalHtml;}
  function setStaticAttribute(selector,attribute,english){const el=$(selector);if(!el)return;const key=`original${attribute.replace(/[^a-z]/gi,'')}`;if(el.dataset[key]===undefined)el.dataset[key]=el.getAttribute(attribute)||'';el.setAttribute(attribute,language==='en'?english:el.dataset[key]);}
  function applyStaticLanguage(){
    document.documentElement.lang=language;document.title=language==='en'?'Football Guessing Game':'Futbolcu Tahmin Oyunu';
    Object.entries(staticEnglish).forEach(([selector,value])=>setStaticCopy(selector,value));
    setStaticAttribute('nav.tabs','aria-label',staticEnglish['nav.tabs']);
    setStaticAttribute('.brand','aria-label',language==='en'?'Football Guessing Game home':'');
    const select=$('#languageSelect');if(select)select.value=language;
    const fields=$$('[data-player-name]');fields.forEach((input,index)=>{const oldTr=`Oyuncu ${index+1}`,oldEn=`Player ${index+1}`;if(input.value===oldTr||input.value===oldEn)input.value=t('player',{n:index+1});const label=input.parentElement?.querySelector('span');if(label)label.innerHTML=`<b class="player-dot ${index%2?'dot-b':'dot-a'}"></b> ${index+1}. ${t('player')}`;});
    applyRulesLanguage();renderPoolStats();
  }
  function applyRulesLanguage(){
    const cards=$$('#rulesTab .rules-card');if(cards.length<3)return;
    const set=(el,en)=>{if(!el)return;if(el.dataset.originalHtml===undefined)el.dataset.originalHtml=el.innerHTML;el.innerHTML=language==='en'?en:el.dataset.originalHtml;};
    const first=cards[0];set(first.querySelector('.eyebrow'),'4 GUESSES');set(first.querySelector('h3'),'Turns rotate between players.');
    const headers=$$('.rules-head span',first);['Guess','Turn','No clue','With extra clue'].forEach((v,i)=>set(headers[i],v));
    const rows=$$('.rules-row:not(.rules-head)',first);['First player','Next player','Next player','Next player','Round ends'].forEach((v,i)=>set(rows[i]?.children[1],v));
    set(first.querySelector('.micro-copy'),'The first clue is free. Each extra clue costs 2 points for that guess. Passing or a wrong answer moves the turn on.');
    const second=cards[1];set(second.querySelector('.eyebrow'),'FAMILIARITY RATING');set(second.querySelector('h3'),'General familiarity scale');
    const ratingTexts=['A worldwide icon recognized even by people who do not follow football','A globally known star with major tournament, award, or club achievements','An internationally recognized top player who made an impact in a major league or national team','Known to most regular football fans; stood out at a strong league or club','Well known in their country or region, with more limited international recognition','Known to some football fans for an important club or era. Steady ★ and ×2 points.','Known in a particular league, club, or fan community. Flashing ★ and ×5 points.','Recognized by people who follow a country’s league or club history closely. Flashing ★ and ×5 points.','Known in a small football community; a challenging profile in the general pool. Flashing ★ and ×5 points.','Very few people will recognize this niche or local player. Flashing ★ and ×5 points.'];
    $$('.rating-list span',second).forEach((el,i)=>set(el,ratingTexts[i]));
    set(second.querySelector('.micro-copy'),'Ratings depend on the target audience; nationality or activity alone does not determine a rating. Ratings 6–10 use normal points. Admins may use EA FC overall ratings as a reference for star questions, then decide based on the family audience.');
    const third=cards[2];set(third.querySelector('.eyebrow'),'4 CLUES · HARDEST FIRST');set(third.querySelector('h3'),'How a profile is revealed');
    ['Starting clue','Extra clue','Extra clue','Final clue'].forEach((v,i)=>set($$('.clue-preview-row span',third)[i],v));
    set(third.querySelector('.micro-copy'),'Preferred source for checking club histories: Transfermarkt.');
  }

  Object.assign(staticEnglish,{
    '.intro-row .eyebrow':'GUESS THE PLAYER FROM THEIR CLUBS',
    'button[data-tab="match"]':'<span>01</span> Football match','button[data-tab="rules"]':'<span>02</span> Rules','button[data-tab="records"]':'<span>03</span> High scores',
    '.setup-card .section-heading .eyebrow':'SET UP A MATCH','#playerCountLabel':'Number of players','#roundCountLabel':'Number of rounds',
    '#playerCount option[value="1"]':'1 player','#playerCount option[value="2"]':'2 players','#playerCount option[value="3"]':'3 players','#playerCount option[value="4"]':'4 players',
    '#roundCount option[value="5"]':'5 rounds · quick match','#roundCount option[value="10"]':'10 rounds · full match',
    '.how-card .eyebrow':'HOW TO PLAY','.game-topline .eyebrow':'WHO IS THIS PLAYER?','.points-bubble small':'POINTS',
    '#guessFieldLabel':'Your guess','#matchScoreEyebrow':'MATCH SCORE','#matchScoreHeading':'Scoreboard',
    '#rulesTab .lab-intro .eyebrow':'GAME PLAN v0.1','#rulesTab .lab-intro h2':'Rules and rating scale','#rulesTab .lab-intro > p':'A player’s rating represents familiarity. Round points depend on when they are guessed.',
    'footer>p:first-of-type':'Football Guessing Game <small>· a family football guessing game</small>'
  });

  function readSaved(){ try { return JSON.parse(localStorage.getItem(CUSTOM_KEY) || '[]'); } catch { return []; } }
  function allProfiles(){
    const wikidata=(window.WIKIDATA_PLAYER_CATALOG||[]).filter(profile=>profile.playable);
    const openFootball=(window.OPENFOOTBALLBASE_PLAYER_CATALOG||[]).filter(profile=>profile.playable);
    const merged=[...wikidata,...openFootball,...window.PLAYER_POOL,...savedProfiles];
    const profiles=new Map();
    const applyAdminRating=profile=>{
      const ratingData=adminRatings.get(normalized(profile.name));
      const rating=typeof ratingData==='object'?Number(ratingData.rating):Number(ratingData);
      if(!Number.isFinite(rating))return profile;
      const updated={...profile};
      updated.adminRating=rating;
      updated.playedInTurkey=typeof ratingData==='object'&&Boolean(ratingData.playedInTurkey);
      if(typeof ratingData==='object'&&Array.isArray(ratingData.turkeyClubs))updated.turkeyClubs=ratingData.turkeyClubs;
      if(rating>=1&&rating<=4){updated.ratingBand='1-4';delete updated.rating;}
      else if(rating===5){updated.rating=5;delete updated.ratingBand;}
      else if(rating>=6){updated.ratingBand='6+';delete updated.rating;}
      return updated;
    };
    for(const profile of merged){
      const key=normalized(profile.name);
      const prior=profiles.get(key);
      if(!prior){profiles.set(key,applyAdminRating(profile));continue;}
      const clubs=[...(prior.clubs||[]),...(profile.clubs||[])];
      const uniqueClubs=[...new Map(clubs.map(item=>{
        const name=typeof item==='string'?item:item.name||'';
        return [normalized(name),item];
      })).values()];
      const merged={...prior,...profile,clubs:uniqueClubs};
      profiles.set(key,applyAdminRating(merged));
    }
    return [...profiles.values()].filter(profile=>!excludedNames.has(normalized(profile.name))).map(profile=>refreshCatalogClues(profile));
  }
  function refreshCatalogClues(profile){
    const career=profile.career||[];
    if(!profile.country||career.length<2||!Array.isArray(profile.clues)||profile.clues.length<4)return profile;
    const country=profile.country;
    const birthplace=profile.clueFacts?.find(fact=>fact.kind==='birthplace')?.place||String(profile.birthPlace||'').split(',').map(part=>part.trim()).filter(Boolean)[0]||'';
    const first=career[0].name||career[0].club||profile.clubs?.[0]?.name||profile.clubs?.[0];
    const second=career[1].name||career[1].club||profile.clubs?.[1]?.name||profile.clubs?.[1];
    const spell=(row,name)=>{
      const start=row?.startYear,end=row?.endYear;
      if(start&&end&&start!==end)return `${start}–${end} yılları arasında ${name} forması giydi.`;
      if(start)return `${start} yılından itibaren ${name} forması giydi.`;
      return `Kariyerinde ${name} forması giydi.`;
    };
    const countryFact=profile.countrySource?.includes('P1532')?`Bu futbolcu ${country} millî takımını temsil etti.`:`Bu futbolcu ${country} vatandaşıdır.`;
    const clues=[`${countryFact} Kariyerinde ${first} forması giydi.`];
    clues.push(birthplace?`${birthplace} doğumlu; kariyerinde ${second} forması da giydi.`:spell(career[1],second));
    const achievementFact=profile.clueFacts?.[2];
    if(achievementFact&&achievementFact.kind!=='career_spell'&&achievementFact.kind!=='career_list')clues.push(profile.clues[2]);
    else{
      const middle=career[Math.max(1,Math.floor(career.length/2))]||career[career.length-1];
      clues.push(spell(middle,middle.name||middle.club));
    }
    const clubs=[...new Set(career.map(row=>row.name||row.club).filter(Boolean))];
    clues.push(clubs.length?`Kariyerindeki kulüpler: ${clubs.join(', ')}.`:profile.clues[3]);
    return {...profile,clues};
  }
  const pool=allProfiles();
  const nameSuggestionPool=[...new Map(pool.filter(profile=>profile.name).map(profile=>[normalized(profile.name),{name:profile.name,country:profile.country||'',aliases:profile.aliases||[]}])).values()]
    .sort((a,b)=>a.name.localeCompare(b.name,'tr'));
  const openCareerCount=pool.filter(profile=>(profile.career||[]).some(spell=>spell.endYear==null)).length;
  function renderPoolStats(){$('#poolStats').textContent=t('poolStats',{total:pool.length,open:openCareerCount});}
  function renderPlayerInputs(count=Number($('#playerCount').value)||2){
    $('#playerCountBadge').textContent=`${count} ${language==='en'?'PLAYERS':'OYUNCU'}`;
    $('#playerInputs').innerHTML=Array.from({length:count},(_,index)=>`<label class="field"><span><b class="player-dot ${index%2?'dot-b':'dot-a'}"></b> ${index+1}. ${t('player')}</span><input data-player-name="${index}" value="${t('player')} ${index+1}" maxlength="22" autocomplete="off"></label>`).join('');
  }
  $('#playerCount').addEventListener('change',event=>renderPlayerInputs(Number(event.target.value)));
  renderPlayerInputs();
  function aliasesFor(profile){ return [profile.name, ...(profile.aliases || [])].map(normalized).filter(Boolean); }
  let visibleSuggestions=[];
  let activeSuggestion=-1;
  const nameTokens=name=>String(name).split(/[\s\-'’‐‑‒–—]+/).map(normalized).filter(Boolean);
  function closeGuessSuggestions(){
    $('#guessSuggestionMenu').classList.add('is-hidden');
    $('#guessInput').setAttribute('aria-expanded','false');
    $('#guessInput').removeAttribute('aria-activedescendant');
    $('#guessSuggestionOptions').innerHTML='';
    visibleSuggestions=[];
    activeSuggestion=-1;
  }
  function renderGuessSuggestions(value){
    const query=normalized(value);
    if(query.length<2){closeGuessSuggestions();return;}
    const matches=nameSuggestionPool.filter(item=>{
      const names=[item.name,...item.aliases];
      return names.some(name=>normalized(name).startsWith(query)||nameTokens(name).some(part=>part.startsWith(query)));
    });
    if(!matches.length){closeGuessSuggestions();return;}
    visibleSuggestions=matches.slice(0,10);
    activeSuggestion=-1;
    $('#guessSuggestionMeta').textContent=matches.length>10?`${matches.length} ${t('guessMore')}`:`${matches.length} ${t('guessCount')}`;
    $('#guessSuggestionOptions').innerHTML=visibleSuggestions.map((item,index)=>`<button id="guessSuggestion${index}" class="guess-suggestion" type="button" role="option" aria-selected="false" data-suggestion-index="${index}"><span>${esc(item.name)}</span>${item.country?`<small>${esc(countryName(item.country))}</small>`:''}</button>`).join('');
    $('#guessSuggestionMenu').classList.remove('is-hidden');
    $('#guessInput').setAttribute('aria-expanded','true');
  }
  function setActiveSuggestion(index){
    if(!visibleSuggestions.length)return;
    activeSuggestion=(index+visibleSuggestions.length)%visibleSuggestions.length;
    $$('.guess-suggestion').forEach((button,i)=>button.setAttribute('aria-selected',String(i===activeSuggestion)));
    $('#guessInput').setAttribute('aria-activedescendant',`guessSuggestion${activeSuggestion}`);
  }
  function chooseSuggestion(index){
    const item=visibleSuggestions[index];
    if(!item)return;
    $('#guessInput').value=item.name;
    closeGuessSuggestions();
    $('#guessInput').focus({preventScroll:true});
  }
  function uniqueNameParts(profile){
    const profiles=allProfiles();
    const partsFor=item=>[item.name,...(item.aliases||[])].flatMap(name=>String(name).trim().split(/\s+/).map(normalized)).filter(part=>part.length>=4);
    const counts=new Map();
    for(const item of profiles){
      for(const part of new Set(partsFor(item))) counts.set(part,(counts.get(part)||0)+1);
    }
    return new Set(partsFor(profile).filter(part=>counts.get(part)===1));
  }
  function isCorrect(profile, guess){
    const value=normalized(guess);
    if(!value)return false;
    const surnameAliases=[profile.name,...(profile.aliases||[])].flatMap(name=>{
      const parts=String(name).trim().split(/\s+/);
      return parts.slice(1).map((_,index)=>normalized(parts.slice(index+1).join(' ')));
    });
    return aliasesFor(profile).includes(value)||uniqueNameParts(profile).has(value)||surnameAliases.includes(value);
  }
  function setTab(name){
    $$('.tab').forEach(button => button.classList.toggle('is-active',button.dataset.tab===name));
    $$('.tab-panel').forEach(panel => panel.classList.toggle('is-active',panel.id===`${name}Tab`));
  }
  $$('.tab').forEach(button => button.addEventListener('click',()=>setTab(button.dataset.tab)));
  $$('[data-open-tab]').forEach(button=>button.addEventListener('click',()=>setTab(button.dataset.openTab)));

  function isRetiredByCareerHistory(profile){
    const career=profile?.career;
    if(!Array.isArray(career)||!career.length||career.some(spell=>spell.endYear==null||spell.endYear===''))return false;
    const years=career.map(spell=>Number(spell.endYear)).filter(Number.isFinite);
    return years.length>0&&Math.max(...years)<=2020;
  }
  function selectProfile(){
    const all=allProfiles();
    const profiles=match?.difficulty==='easy'?all.filter(profile=>[7,8,9].includes(Number(profile.adminRating))):all;
    const choices=profiles.filter(profile=>profile.id!==previousId);
    const noImmediateRepeat=choices.length ? choices : profiles;
    const retiredLimit=match?.difficulty==='easy'?Infinity:match?.total===5?1:match?.total===10?2:Infinity;
    const eligible=noImmediateRepeat.filter(profile=>!isRetiredByCareerHistory(profile)||match.retiredCount<retiredLimit);
    const pool=eligible.length?eligible:noImmediateRepeat;
    if(!pool.length) return null;
    const selected=pool[Math.floor(Math.random()*pool.length)];
    previousId=selected.id;
    if(match&&isRetiredByCareerHistory(selected))match.retiredCount++;
    return selected;
  }
  function beginMatch(){
    getSoundEngine();
    loadFailureAudio();
    const inputs=$$('[data-player-name]');
    const names=inputs.map((input,index)=>input.value.trim()||`${t('player')} ${index+1}`);
    match={names,scores:names.map(()=>0),total:Number($('#roundCount').value),difficulty:$('#difficulty').value,round:-1,starter:0,stage:0,profile:null,retiredCount:0,revealed:1,hintTaken:false,remainingPoints:names.length===3?25:names.length>3?22:null,ended:false,secondsLeft:TURN_SECONDS};
    localStorage.setItem(MATCH_SIZE_KEY,String(match.total));
    localStorage.setItem(PLAYER_COUNT_KEY,String(names.length));
    document.body.classList.add('game-running');
    $('#setupPanel').classList.add('is-hidden');$('#gamePanel').classList.remove('is-hidden');
    startRound();
  }
  function startRound(){
    stopRoundTimer();
    if(match.round+1>=match.total){finishMatch();return;}
    match.round+=1;match.starter=match.round%match.names.length;match.stage=0;match.revealed=1;match.hintTaken=false;match.ended=false;match.secondsLeft=TURN_SECONDS;match.lastCountdownBeep=null;match.profile=selectProfile();
    $('#roundResult').classList.add('is-hidden');$('#roundResult').innerHTML='';$('#gameMessage').textContent='';$('#gameMessage').className='game-message';$('#guessInput').value='';closeGuessSuggestions();
    $('#nextRound').classList.add('is-hidden');$('#guessForm').classList.remove('is-hidden');$('#gameActions').classList.remove('is-hidden');$('#passTurn').classList.remove('is-hidden');
    renderMatch();
    announceTurn(match.names[currentPlayer()]);
    startRoundTimer();
  }
  function currentPlayer(){return (match.starter+match.stage)%match.names.length;}
  function currentBase(){return match.names.length>2?match.remainingPoints:POINTS[match.stage]??0;}
  function ratingGroup(profile){if(profile?.ratingBand==='1-4')return 'low';if(profile?.ratingBand==='6+')return 'normal';const rating=Number(profile?.rating);if(rating===5)return 'five';if(rating>=1&&rating<=4)return 'low';return 'normal';}
  function ratingMultiplier(profile){const group=ratingGroup(profile);return group==='low'?5:group==='five'?2:1;}
  function currentScore(){const cluePenalty=match.names.length<=2&&match.hintTaken?2:0;return Math.max(0,currentBase()-cluePenalty)*ratingMultiplier(match.profile);}
  function timerText(seconds){const minutes=Math.floor(seconds/60),remainder=seconds%60;return `${String(minutes).padStart(2,'0')}:${String(remainder).padStart(2,'0')}`;}
  function updateRoundTimer(){const timer=$('#roundTimer');if(!match||match.ended)return;const left=Math.max(0,match.secondsLeft);timer.textContent=timerText(left);timer.classList.toggle('timer-warning',left<=10);timer.setAttribute('aria-label',`${t('timeLeft')}: ${left} ${language==='en'?'seconds':'saniye'}`);if(left<=5&&match.lastCountdownBeep!==left){match.lastCountdownBeep=left;playCountdownBeep(left);}if(left===0){stopRoundTimer();if(match.names.length<=2&&match.stage>=3){endRound(t('timeUpTitle'),t('timeUpCopy'),null);}else{advanceOpportunity(t('turnTimeUp'),'bad');}}}
  function startRoundTimer(){stopRoundTimer();updateRoundTimer();roundTimerInterval=window.setInterval(()=>{if(!match||match.ended){stopRoundTimer();return;}match.secondsLeft-=1;updateRoundTimer();},1000);}
  function stopRoundTimer(){if(roundTimerInterval!==null){window.clearInterval(roundTimerInterval);roundTimerInterval=null;}}
  function renderMatch(message='',kind=''){
    if(!match?.profile)return;
    $('#roundLabel').textContent=t('round',{n:match.round+1,total:match.total});
    $('#turnEyebrow').textContent=language==='en'?'YOUR TURN':'SIRA';$('#endMatch').textContent=t('endMatch');
    $('#turnName').textContent=match.names[currentPlayer()];
    $('#availablePoints').textContent=currentScore();
    const activeClueIndex=match.revealed-1;
    $('#clueNumber').textContent=t('clue',{n:activeClueIndex+1});
    const clues=getClues(match.profile);$('#clueText').textContent=clues[activeClueIndex];
    const bonusRating=Number(match.profile.rating);
    const bonusGroup=ratingGroup(match.profile);
    const hasBonus=bonusGroup==='low'||bonusGroup==='five';
    $('#bonusStar').classList.toggle('is-hidden',!hasBonus);
    $('#bonusStar').classList.toggle('bonus-star-flashing',bonusGroup==='low');
    $('#bonusStar').title=bonusGroup==='low'?(language==='en'?'Rating 1–4: ×5 points':'Rating 1–4: puanlar ×5'):bonusGroup==='five'?(language==='en'?'Rating 5: ×2 points':'Rating 5: puanlar ×2'):'';
    $('#requestHint').innerHTML=t('requestHint',{score:2*ratingMultiplier(match.profile)});
    $('#passTurn').innerHTML=t('pass');
    $('#guessInput').placeholder=t('guessPlaceholder');$('#guessSubmit').textContent=t('guess');
    $('#gameHintList').innerHTML=clues.slice(0,activeClueIndex).map((clue,index)=>`<div class="revealed-hint"><span>${t('hintLabel',{n:index+1})}</span>${esc(clue)}</div>`).join('');
    $('#scoreSteps').innerHTML=match.names.length>2?Array.from({length:match.remainingPoints+1},(_,index)=>`<span>${match.remainingPoints-index}</span>`).join(''):'<span>10</span><span>9 / 7</span><span>6 / 4</span><span>3 / 1</span><span>0</span>';
    $('#roundTimer').textContent=timerText(match.secondsLeft??TURN_SECONDS);$('#roundTimer').classList.toggle('timer-warning',(match.secondsLeft??TURN_SECONDS)<=10);
    const extraLetterClueLocked=match.names.length>2&&match.stage<4&&match.revealed>=4;
    const hintAvailable=match.stage>0&&!match.hintTaken&&!extraLetterClueLocked&&match.revealed<clues.length&&(match.names.length<=2||match.remainingPoints>2);
    $('#requestHint').classList.toggle('is-hidden',!hintAvailable);
    $('#passTurn').disabled=match.ended;
    $('#guessInput').focus({preventScroll:true});
    renderScoreRows();
    if(message){$('#gameMessage').textContent=message;$('#gameMessage').className=`game-message ${kind}`;}
  }
  function renderScoreRows(){
    $('#scoreRows').innerHTML=match.names.map((name,index)=>`<div class="score-row ${!match.ended&&currentPlayer()===index?'current':''}"><span class="score-player"><b class="player-dot ${index?'dot-b':'dot-a'}"></b>${esc(name)}</span><strong class="score-number">${match.scores[index]}</strong></div>`).join('');
  }
  function submitGuess(event){
    event.preventDefault();if(!match||match.ended)return;
    const guess=$('#guessInput').value.trim();if(!guess)return;
    if(isCorrect(match.profile,guess)){
      const winner=currentPlayer();const score=currentScore();match.scores[winner]+=score;
      const multiplier=ratingMultiplier(match.profile);
      playSuccessTone(match.revealed);
      endRound(t('correctTitle',{name:match.names[winner]}),t('correctCopy',{score,bonus:multiplier>1?t('bonusCopy',{multiplier}):''}),winner);
    }else advanceOpportunity(t('wrong',{guess}),'bad');
  }
  function requestHint(){
    if(!match||match.ended||match.hintTaken||match.revealed>=getClues(match.profile).length||(match.names.length>2&&(match.stage<4&&match.revealed>=4||match.remainingPoints<=2)))return;
    if(match.names.length>2)match.remainingPoints-=2;
    match.revealed+=1;match.hintTaken=true;match.secondsLeft=TURN_SECONDS;match.lastCountdownBeep=null;$('#gameMessage').textContent=t('hintOpened',{score:currentScore()});$('#gameMessage').className='game-message';renderMatch($('#gameMessage').textContent,'');startRoundTimer();
  }
  function advanceOpportunity(reason,kind=''){
    if(match.names.length>2){match.remainingPoints-=1;if(match.remainingPoints<=0){endRound(t('allWrongTitle'),t('allWrongCopy'),null);return;}}
    else if(match.stage>=3){endRound(t('allWrongTitle'),t('allWrongCopy'),null);return;}
    match.stage+=1;match.hintTaken=false;match.secondsLeft=TURN_SECONDS;match.lastCountdownBeep=null;$('#guessInput').value='';closeGuessSuggestions();
    const nextName=match.names[currentPlayer()];renderMatch(`${reason} ${t('nextTurn',{name:nextName})}`,kind);announceTurn(nextName);startRoundTimer();
  }
  function passTurn(){if(!match||match.ended)return;playReaction(language==='en'?'Pass!':'Pas!');advanceOpportunity(t('passed',{name:match.names[currentPlayer()]}));}
  function portraitMarkup(profile,small=false){
    const url=safeImageUrl(profile.photo);
    return `<div class="portrait ${small?'portrait-small':''}">${url?`<img src="${esc(url)}" alt="${esc(profile.name)}" loading="lazy" onerror="this.remove()">`:''}</div>`;
  }
  function safeImageUrl(value){try{const url=new URL(value);return ['http:','https:'].includes(url.protocol)?url.href:'';}catch{return ''}}
  function playerArticleMarkup(profile){
    if(!safeImageUrl(profile.photo))return '';
    const articleTitle=profile.wikipediaTitle||profile.career?.find(spell=>spell.sourceTitle)?.sourceTitle||profile.clueFacts?.find(fact=>fact.sourceTitle)?.sourceTitle||profile.name;
    const article=safeImageUrl(profile.wikipediaUrl)||`https://en.wikipedia.org/wiki/${encodeURIComponent(String(articleTitle||'').trim().replace(/\s+/g,'_'))}`;
    return `<small class="photo-credit">${t('article')}: <a href="${esc(article)}" target="_blank" rel="noreferrer">Wikipedia</a></small>`;
  }
  function clubBadges(profile){
    return (profile.clubs||[]).slice(0,7).map(item=>{const club=typeof item==='string'?item:item.name||'';const initials=club.split(/[\s-]+/).filter(Boolean).slice(0,2).map(word=>word[0]).join('').toUpperCase();return `<span class="club-badge" title="${esc(club)}">${esc(initials)}</span>`}).join('');
  }
  function answerMarkup(profile){
    const ea=profile.eaFc;
    const category=ea?.positionCategory||'';
    const position=ea?.position||'';
    const positionWords=language==='en'?{'Forvet':'Forward','Orta saha':'Midfielder','Defans':'Defender','Kaleci':'Goalkeeper'}:{};
    const shownCategory=positionWords[category]||category;
    const positionLabel=shownCategory?`${shownCategory}${position?` (${position})`:''}`:position;
    const sourceMeta=positionLabel?`<div class="answer-profile-meta"><span class="answer-position">${t('position')}: ${esc(positionLabel)}</span></div>`:'';
    return `<div class="answer-card"><div class="answer-info"><div class="answer-name-row">${portraitMarkup(profile,true)}<h3>${esc(profile.name)}</h3></div><p>${esc(countryName(profile.country||''))}</p>${sourceMeta}<div class="answer-clubs">${clubBadges(profile)}</div>${playerArticleMarkup(profile)}</div></div>`;
  }
  function endRound(title,copy,winner){
    if(winner===null)playFailureTone();
    const answerName=match.profile.name;
    const announcement=winner===null
      ?(language==='en'?`Unfortunately, this player's name is ${answerName}.`:`Maalesef bu oyuncunun adı ${answerName}.`)
      :(language==='en'?`Yes, this player's name is ${answerName}.`:`Evet, bu oyuncunun adı ${answerName}.`);
    queueReaction(announcement,winner===null?3200:550,.84);
    stopRoundTimer();match.ended=true;$('#guessForm').classList.add('is-hidden');$('#requestHint').classList.add('is-hidden');$('#passTurn').classList.add('is-hidden');$('#roundResult').classList.remove('is-hidden');
    match.result={title,copy,winner,score:winner===null?null:currentScore()};renderRoundResult();
    $('#gameMessage').textContent='';$('#nextRound').classList.remove('is-hidden');$('#nextRound').innerHTML=match.round+1>=match.total?t('showResult'):t('next');renderScoreRows();
  }
  function renderRoundResult(){if(!match?.result)return;const {title,copy}=match.result;$('#roundResult').innerHTML=`<h3>${esc(title)}</h3><p>${esc(copy)}</p>${answerMarkup(match.profile)}`;}
  function finishMatch(){
    saveMatchHighScores();
    const high=Math.max(...match.scores),winners=match.names.filter((_,index)=>match.scores[index]===high);
    stopRoundTimer();const result=winners.length>1?t('draw'):t('won',{name:winners[0]});
    const scoreLines=match.names.map((name,index)=>`${esc(name)}: ${match.scores[index]}`).join(' · ');
    $('#roundResult').classList.remove('is-hidden');$('#roundResult').innerHTML=`<h3>${esc(result)}</h3><p>${t('finalResult')}: ${scoreLines}</p><button id="restartMatch" class="button button-primary" type="button">${t('restart')}</button>`;
    $('#roundLabel').textContent=t('matchComplete');$('#roundTimer').textContent='00:00';$('#turnName').textContent=t('matchFinished');$('#availablePoints').textContent='—';$('#clueNumber').textContent=language==='en'?'RESULT':'SONUÇ';$('#bonusStar').classList.add('is-hidden');$('#clueText').textContent=language==='en'?'All player scores have been added.':'Tüm katılımcıların puanları toplandı.';$('#gameHintList').innerHTML='';$('#guessForm').classList.add('is-hidden');$('#requestHint').classList.add('is-hidden');$('#passTurn').classList.add('is-hidden');$('#nextRound').classList.add('is-hidden');$('#endMatch').textContent=t('newMatch');$('#restartMatch').addEventListener('click',resetMatch);renderScoreRows();
  }
  function readHighScores(){try{return JSON.parse(localStorage.getItem(HIGH_SCORES_KEY)||'[]').filter(row=>row&&typeof row.name==='string'&&Number.isFinite(Number(row.score))&&Number.isFinite(Date.parse(row.completedAt)));}catch{return [];}}
  function saveMatchHighScores(){
    if(match.highScoresSaved)return;
    const completedAt=new Date().toISOString();
    const rows=readHighScores();
    match.names.forEach((name,index)=>rows.push({name,score:match.scores[index],rounds:match.total,completedAt}));
    rows.sort((a,b)=>Number(b.score)-Number(a.score)||new Date(b.completedAt)-new Date(a.completedAt));
    try{localStorage.setItem(HIGH_SCORES_KEY,JSON.stringify(rows.slice(0,100)));}catch{}
    match.highScoresSaved=true;
    renderHighScores();
  }
  function renderHighScores(){
    const rows=readHighScores();
    $('#highScoreRows').innerHTML=rows.map((row,index)=>`<div class="high-score-row"><span class="high-score-name"><b>${index+1}</b>${esc(row.name)}</span><strong>${Number(row.score)}</strong><time datetime="${esc(row.completedAt)}">${esc(new Intl.DateTimeFormat(messages[language].highScoreDate.locale,{dateStyle:'medium',timeStyle:'short'}).format(new Date(row.completedAt)))}</time></div>`).join('');
    $('#highScoreEmpty').classList.toggle('is-hidden',rows.length>0);
  }
  function resetMatch(){stopRoundTimer();match=null;document.body.classList.remove('game-running');$('#gamePanel').classList.add('is-hidden');$('#setupPanel').classList.remove('is-hidden');$('#endMatch').textContent=t('endMatch');$('#guessForm').classList.remove('is-hidden');$('#passTurn').classList.remove('is-hidden');$('#roundResult').classList.add('is-hidden');$('#playerCount').value='2';renderPlayerInputs(2);}
  $('#startMatch').addEventListener('click',beginMatch);
  $('#guessForm').addEventListener('submit',submitGuess);
  $('#guessInput').addEventListener('input',event=>renderGuessSuggestions(event.target.value));
  $('#guessInput').addEventListener('keydown',event=>{
    if(event.key==='ArrowDown'&&visibleSuggestions.length){event.preventDefault();setActiveSuggestion(activeSuggestion+1);}
    else if(event.key==='ArrowUp'&&visibleSuggestions.length){event.preventDefault();setActiveSuggestion(activeSuggestion<=0?visibleSuggestions.length-1:activeSuggestion-1);}
    else if(event.key==='Enter'&&visibleSuggestions.length){event.preventDefault();chooseSuggestion(activeSuggestion>=0?activeSuggestion:0);}
    else if(event.key==='Escape'&&!$('#guessSuggestionMenu').classList.contains('is-hidden')){event.preventDefault();closeGuessSuggestions();}
  });
  $('#guessSuggestionOptions').addEventListener('mousedown',event=>{if(event.target.closest('.guess-suggestion'))event.preventDefault();});
  $('#guessSuggestionOptions').addEventListener('click',event=>{const option=event.target.closest('.guess-suggestion');if(option)chooseSuggestion(Number(option.dataset.suggestionIndex));});
  $('#guessInput').addEventListener('blur',()=>window.setTimeout(closeGuessSuggestions,120));
  $('#requestHint').addEventListener('click',requestHint);
  $('#passTurn').addEventListener('click',passTurn);
  $('#nextRound').addEventListener('click',()=>{if(match.round+1>=match.total)finishMatch();else startRound();});
  $('#endMatch').addEventListener('click',()=>{if(match?.ended&&match.round+1>=match.total)resetMatch();else if(window.confirm(language==='en'?'End this match and return to setup?':'Bu maçı bitirip kurulum ekranına dönmek istiyor musun?'))resetMatch();});
  function applyLanguage(){applyStaticLanguage();renderHighScores();if(match){if(match.ended&&match.round+1>=match.total)finishMatch();else if(match.ended){if(match.result?.winner!==null&&match.result?.winner!==undefined){const score=match.result.score,multiplier=ratingMultiplier(match.profile);match.result.title=t('correctTitle',{name:match.names[match.result.winner]});match.result.copy=t('correctCopy',{score,bonus:multiplier>1?t('bonusCopy',{multiplier}):''});}else{const timedOut=match.secondsLeft===0;match.result.title=t(timedOut?'timeUpTitle':'allWrongTitle');match.result.copy=t(timedOut?'timeUpCopy':'allWrongCopy');}renderRoundResult();}else{$('#gameMessage').textContent='';renderMatch();}}}
  $('#languageSelect').addEventListener('change',event=>{language=event.target.value==='en'?'en':'tr';localStorage.setItem(LANGUAGE_KEY,language);applyLanguage();});

  const rounds=localStorage.getItem(MATCH_SIZE_KEY);if(rounds&&['5','10'].includes(rounds))$('#roundCount').value=rounds;
  const savedPlayerCount=localStorage.getItem(PLAYER_COUNT_KEY);if(savedPlayerCount&&['1','2','3','4'].includes(savedPlayerCount)){$('#playerCount').value=savedPlayerCount;renderPlayerInputs(Number(savedPlayerCount));}
  renderPlayerInputs(Number($('#playerCount').value)||2);applyLanguage();renderHighScores();
})();
