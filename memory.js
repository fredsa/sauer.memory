(() => {
  'use strict';

  const CONFIG = {
    imagesBase: 'images/',
    soundsBase: 'sounds/',
    minFeedbackMs: 700,
    cardBacks: [
      { id: 'starfish', label: 'Starfish', image: 'starfish.jpg' },
      { id: 'sunflower', label: 'Sunflower', image: 'sunflower.jpg' },
    ],
    versions: [
      {
        id: 'adam',
        label: 'Adam',
        thumb: 'adam.jpg',
        parents: 'bradMisha',
        welcomeImage: 'adam.jpg',
        welcomeWidth: 120,
        welcomeHeight: 120,
        welcomeAlt: 'Adam',
        welcomeMessage: "LET'S PLAY MEMORY ADAM !!",
        welcomeSound: "rachel let's play memory.wav",
        winImage: 'brad misha.jpg',
        winAlt: 'Brad and Misha',
        winMessage: 'YOU WIN, ADAM !!!!!!!!!',
      },
      {
        id: 'kelly',
        label: 'Kelly',
        thumb: 'kelly.jpg',
        parents: 'daveJenny',
        welcomeImage: 'kelly dave intro.jpg',
        welcomeWidth: 240,
        welcomeHeight: 268,
        welcomeAlt: 'Kelly and Dave',
        welcomeMessage: "LET'S PLAY MEMORY KELLY !!",
        welcomeSound: "sarah let's play memory.wav",
        winImage: 'dave jenny.jpg',
        winAlt: 'Dave and Jenny',
        winMessage: 'YOU WIN, KELLY !!!!!!!!!',
      },
      {
        id: 'rachael',
        label: 'Rachael',
        thumb: 'rachel.jpg',
        parents: 'bradMisha',
        welcomeImage: 'rachel.jpg',
        welcomeWidth: 120,
        welcomeHeight: 120,
        welcomeAlt: 'Rachael',
        welcomeMessage: "LET'S PLAY MEMORY RACHAEL !!",
        welcomeSound: "rachel let's play memory.wav",
        winImage: 'brad misha.jpg',
        winAlt: 'Brad and Misha',
        winMessage: 'YOU WIN, RACHAEL !!!!!!!!!',
      },
      {
        id: 'sarah',
        label: 'Sarah',
        thumb: 'sarah.jpg',
        parents: 'daveJenny',
        welcomeImage: 'sarah intro.jpg',
        welcomeWidth: 240,
        welcomeHeight: 320,
        welcomeAlt: 'Sarah',
        welcomeMessage: "LET'S PLAY MEMORY SARAH !!",
        welcomeSound: "jenny let's play memory sarah.wav",
        winImage: 'dave jenny.jpg',
        winAlt: 'Dave and Jenny',
        winMessage: 'YOU WIN, SARAH !!!!!!!!!',
      },
    ],
    youWinSounds: [
      'jenny great job you got them all.wav',
      'jenny yeah you did it all.wav',
    ],
    matchSounds: [
      'sarah alright!.wav',
      'rachel alright!.wav',
    ],
    mismatchSounds: [
      'sarah uh-uh-uh try again1.wav',
      'sarah uh-uh-uh try again2.wav',
      'rachel nope!.wav',
      "adam that's funny.wav",
      "jenny silly those don't match.wav",
    ],
    boardSizes: [
      { rows: 2, cols: 2 },
      { rows: 3, cols: 2 },
      { rows: 4, cols: 2 },
      { rows: 4, cols: 3 },
      { rows: 4, cols: 4 },
    ],
    pairs: [
      {
        cards: [
          { name: 'Adam', image: 'adam.jpg', sound: 'adam.wav' },
          { name: 'Rachael', image: 'rachel.jpg', sound: 'rachel adam.wav' },
        ],
        pairedImage: 'rachel adam.jpg',
        pairedName: 'Rachael and Adam',
      },
      {
        cards: [
          {
            name: 'Brad',
            image: 'brad.jpg',
            sound: 'brad uncle.wav',
            parentSoundFor: 'bradMisha',
            parentSound: 'brad dad.wav',
          },
          {
            name: 'Misha',
            image: 'misha.jpg',
            sound: 'misha ant.wav',
            parentSoundFor: 'bradMisha',
            parentSound: 'misha mom.wav',
          },
        ],
        pairedImage: 'brad misha.jpg',
        pairedName: 'Brad and Misha',
      },
      {
        cards: [
          {
            name: 'Jenny',
            image: 'jenny.jpg',
            sound: 'jenny ant.wav',
            parentSoundFor: 'daveJenny',
            parentSound: 'jenny mommy.wav',
          },
          {
            name: 'Dave',
            image: 'dave.jpg',
            sound: 'dave uncle.wav',
            parentSoundFor: 'daveJenny',
            parentSound: 'dave dad.wav',
          },
        ],
        pairedImage: 'dave jenny.jpg',
        pairedName: 'Dave and Jenny',
      },
      {
        cards: [
          { name: 'Joel', image: 'joel.jpg', sound: 'joel uncle.wav' },
          { name: 'Andrea', image: 'andrea.jpg', sound: 'andrea ant.wav' },
        ],
        pairedImage: 'andrea joel.jpg',
        pairedName: 'Andrea and Joel',
      },
      {
        cards: [
          { name: 'Amber', image: 'amber.jpg', sound: 'amber ant.wav' },
          { name: 'Fred', image: 'fred.jpg', sound: 'fred uncle.wav' },
        ],
        pairedImage: 'fred mickey amber.jpg',
        pairedName: 'Fred, Mickey, and Amber',
      },
      {
        cards: [
          { name: 'Sarah', image: 'sarah.jpg', sound: 'sarah sister.wav' },
          { name: 'Kelly', image: 'kelly.jpg', sound: '(sarah as) kelly sarah.wav' },
        ],
        pairedImage: 'sarah kelly.jpg',
        pairedName: 'Sarah and Kelly',
      },
      {
        cards: [
          { name: 'Phil', image: 'phil.jpg', sound: 'phil papa.wav' },
          { name: 'Rita', image: 'rita.jpg', sound: 'rita grandma.wav' },
        ],
        pairedImage: 'phil rita.jpg',
        pairedName: 'Phil and Rita',
      },
      {
        cards: [
          { name: 'Karen', image: 'karen.jpg', sound: 'karen grandma.wav' },
          { name: 'Mike', image: 'mike.jpg', sound: 'mike grandpa.wav' },
        ],
        pairedImage: 'mike karen.jpg',
        pairedName: 'Mike and Karen',
      },
      {
        cards: [
          { name: 'Tally', image: 'tally.jpg', sound: 'amber woof woof.wav' },
          { name: 'Junior', image: 'junior.jpg', sound: 'amber miauw.wav' },
        ],
        pairedImage: 'tally junior.jpg',
        pairedName: 'Tally and Junior',
      },
      {
        cards: [
          { name: 'John', image: 'john.jpg', sound: 'john uncle.wav' },
          { name: 'Ashley', image: 'ashley.jpg', sound: 'ashley ant.wav' },
        ],
        pairedImage: 'john ashley.jpg',
        pairedName: 'John and Ashley',
      },
    ],
  };

  const introScreen = document.getElementById('intro-screen');
  const versionOptions = document.getElementById('version-options');
  const cardBackOptions = document.getElementById('card-back-options');
  const scenarioGrid = document.getElementById('scenario-grid');
  const welcomePanel = document.getElementById('welcome-panel');
  const welcomeImage = document.getElementById('welcome-image');
  const welcomeMessage = document.getElementById('welcome-message');

  const gameScreen = document.getElementById('game-screen');
  const gameBoard = document.getElementById('game-board');
  const matchedPairs = document.getElementById('matched-pairs');
  const restartButton = document.getElementById('restart-button');

  const winScreen = document.getElementById('win-screen');
  const winImage = document.getElementById('win-image');
  const winMessage = document.getElementById('win-message');
  const playAgainButton = document.getElementById('play-again-button');

  const versionButtons = new Map();
  const cardBackButtons = new Map();
  const scenarioButtons = [];
  const scenarioThumbs = [];

  let selectedVersion = null;
  let selectedCardBack = null;
  let currentAudio = null;
  let firstFlippedCard = null;
  let remainingPairs = 0;
  let isBusy = false;
  let gameId = 0;

  function assetUrl(base, filename) {
    return base + encodeURIComponent(filename);
  }

  function getCardBackUrl() {
    return assetUrl(CONFIG.imagesBase, selectedCardBack.image);
  }

  function getCardSound(side, version) {
    if (side.parentSoundFor && side.parentSoundFor === version.parents) {
      return side.parentSound;
    }
    return side.sound;
  }

  function pickRandom(items) {
    return items[Math.floor(Math.random() * items.length)];
  }

  function shuffle(items) {
    const copy = items.slice();
    for (let i = copy.length - 1; i > 0; i -= 1) {
      const j = Math.floor(Math.random() * (i + 1));
      [copy[i], copy[j]] = [copy[j], copy[i]];
    }
    return copy;
  }

  function stopCurrentAudio() {
    if (currentAudio) {
      currentAudio.pause();
      currentAudio.currentTime = 0;
      currentAudio = null;
    }
  }

  function playClip(filename) {
    if (!filename) return;
    stopCurrentAudio();
    const audio = new Audio(assetUrl(CONFIG.soundsBase, filename));
    currentAudio = audio;
    audio.play().catch(() => {});
  }

  function playClipAndWait(filename) {
    stopCurrentAudio();
    const minDelay = new Promise((resolve) => setTimeout(resolve, CONFIG.minFeedbackMs));
    if (!filename) {
      return minDelay;
    }

    const audioPromise = new Promise((resolve) => {
      const audio = new Audio(assetUrl(CONFIG.soundsBase, filename));
      currentAudio = audio;
      let settled = false;

      const finish = () => {
        if (settled) return;
        settled = true;
        clearTimeout(safetyTimer);
        audio.removeEventListener('ended', finish);
        audio.removeEventListener('error', finish);
        if (currentAudio === audio) {
          currentAudio = null;
        }
        resolve();
      };

      const safetyTimer = setTimeout(finish, 6000);
      audio.addEventListener('ended', finish);
      audio.addEventListener('error', finish);
      audio.play().catch(finish);
    });

    return Promise.all([audioPromise, minDelay]);
  }

  function preloadImages(filenames) {
    for (const filename of filenames) {
      const img = new Image();
      img.src = assetUrl(CONFIG.imagesBase, filename);
    }
  }

  function showScreen(screen) {
    introScreen.hidden = screen !== 'intro';
    gameScreen.hidden = screen !== 'game';
    winScreen.hidden = screen !== 'win';
  }

  function updateScenarioButtonsState() {
    const ready = Boolean(selectedVersion && selectedCardBack);
    for (const button of scenarioButtons) {
      button.disabled = !ready;
    }
  }

  function selectVersion(version, playWelcome) {
    selectedVersion = version;

    for (const [id, button] of versionButtons) {
      button.setAttribute('aria-pressed', String(id === version.id));
    }

    welcomeImage.src = assetUrl(CONFIG.imagesBase, version.welcomeImage);
    welcomeImage.width = version.welcomeWidth;
    welcomeImage.height = version.welcomeHeight;
    welcomeImage.alt = version.welcomeAlt;
    welcomeImage.hidden = false;
    welcomeMessage.textContent = version.welcomeMessage;
    welcomePanel.classList.add('ready');

    winImage.src = assetUrl(CONFIG.imagesBase, version.winImage);
    winImage.alt = version.winAlt;
    winMessage.textContent = version.winMessage;

    updateScenarioButtonsState();

    if (playWelcome) {
      playClip(version.welcomeSound);
    }
  }

  function selectCardBack(cardBack) {
    selectedCardBack = cardBack;

    for (const [id, button] of cardBackButtons) {
      button.setAttribute('aria-pressed', String(id === cardBack.id));
    }

    const url = getCardBackUrl();
    for (const button of scenarioButtons) {
      button.classList.add('has-card-back');
    }
    for (const thumb of scenarioThumbs) {
      thumb.src = url;
      thumb.hidden = false;
    }

    updateScenarioButtonsState();
  }

  function createOptionButton(label, imageFilename) {
    const button = document.createElement('button');
    button.type = 'button';
    button.className = 'option-button';
    button.setAttribute('aria-pressed', 'false');

    const img = document.createElement('img');
    img.src = assetUrl(CONFIG.imagesBase, imageFilename);
    img.width = 60;
    img.height = 60;
    img.alt = '';

    const text = document.createElement('span');
    text.textContent = label;

    button.append(img, text);
    return button;
  }

  function initIntroScreen() {
    for (const version of CONFIG.versions) {
      const button = createOptionButton(version.label, version.thumb);
      button.addEventListener('click', () => selectVersion(version, true));
      versionButtons.set(version.id, button);
      versionOptions.appendChild(button);
    }

    for (const cardBack of CONFIG.cardBacks) {
      const button = createOptionButton(cardBack.label, cardBack.image);
      button.addEventListener('click', () => selectCardBack(cardBack));
      cardBackButtons.set(cardBack.id, button);
      cardBackOptions.appendChild(button);
    }

    welcomePanel.addEventListener('click', () => {
      if (selectedVersion) {
        playClip(selectedVersion.welcomeSound);
      }
    });

    for (const size of CONFIG.boardSizes) {
      const cardCount = size.rows * size.cols;
      const button = document.createElement('button');
      button.type = 'button';
      button.className = 'scenario-button';
      button.style.setProperty('--cols', String(size.cols));
      button.setAttribute('aria-label', `Play ${size.rows} by ${size.cols} game (${cardCount} cards)`);

      for (let i = 0; i < cardCount; i += 1) {
        const cell = document.createElement('span');
        cell.className = 'scenario-cell';

        const thumb = document.createElement('img');
        thumb.width = 20;
        thumb.height = 20;
        thumb.alt = '';
        thumb.hidden = true;
        scenarioThumbs.push(thumb);

        cell.appendChild(thumb);
        button.appendChild(cell);
      }

      button.addEventListener('click', () => startGame(size));
      scenarioButtons.push(button);
      scenarioGrid.appendChild(button);
    }
  }

  function returnToIntro() {
    gameId += 1;
    stopCurrentAudio();
    firstFlippedCard = null;
    isBusy = false;
    showScreen('intro');
    if (selectedVersion) {
      playClip(selectedVersion.welcomeSound);
    }
  }

  function initGameControls() {
    restartButton.addEventListener('click', returnToIntro);
    playAgainButton.addEventListener('click', returnToIntro);
  }

  function flipCard(card, faceUp) {
    card.flipped = faceUp;
    card.img.src = faceUp ? assetUrl(CONFIG.imagesBase, card.image) : getCardBackUrl();
    card.img.alt = faceUp ? card.name : 'Face-down card';
    card.button.classList.toggle('flipped', faceUp);
    card.button.setAttribute('aria-label', faceUp ? card.name : 'Flip card');
  }

  function markCardMatched(card) {
    card.matched = true;
    card.button.classList.add('matched');
    card.button.disabled = true;
    card.button.tabIndex = -1;
    card.button.setAttribute('aria-hidden', 'true');
  }

  function addMatchedPairImage(card) {
    const img = document.createElement('img');
    img.src = assetUrl(CONFIG.imagesBase, card.pairedImage);
    img.width = 120;
    img.height = 120;
    img.alt = card.pairedName;
    matchedPairs.appendChild(img);
  }

  async function handleCardClick(card) {
    if (isBusy || card.matched || card.flipped) {
      return;
    }

    flipCard(card, true);

    if (!firstFlippedCard) {
      firstFlippedCard = card;
      playClip(card.sound);
      return;
    }

    const turnGameId = gameId;
    const firstCard = firstFlippedCard;
    firstFlippedCard = null;
    isBusy = true;

    try {
      if (card.pairId === firstCard.pairId) {
        await playClipAndWait(pickRandom(CONFIG.matchSounds));
        if (turnGameId !== gameId) return;
        markCardMatched(firstCard);
        markCardMatched(card);
        addMatchedPairImage(card);
        remainingPairs -= 1;

        if (remainingPairs === 0) {
          await playClipAndWait(pickRandom(CONFIG.youWinSounds));
          if (turnGameId !== gameId) return;
          showScreen('win');
          playAgainButton.focus();
        }
      } else {
        await playClipAndWait(pickRandom(CONFIG.mismatchSounds));
        if (turnGameId !== gameId) return;
        flipCard(firstCard, false);
        flipCard(card, false);
      }
    } finally {
      if (turnGameId === gameId) {
        isBusy = false;
      }
    }
  }

  function startGame({ rows, cols }) {
    if (!selectedVersion || !selectedCardBack) {
      return;
    }

    gameId += 1;
    stopCurrentAudio();
    firstFlippedCard = null;
    isBusy = false;

    const pairCount = (rows * cols) / 2;
    remainingPairs = pairCount;

    const chosenPairs = shuffle(CONFIG.pairs).slice(0, pairCount);
    const imagesToPreload = [selectedCardBack.image];
    const deck = [];

    chosenPairs.forEach((pair, pairId) => {
      imagesToPreload.push(pair.pairedImage);
      for (const side of pair.cards) {
        imagesToPreload.push(side.image);
        deck.push({
          pairId,
          name: side.name,
          image: side.image,
          sound: getCardSound(side, selectedVersion),
          pairedImage: pair.pairedImage,
          pairedName: pair.pairedName,
          flipped: false,
          matched: false,
          button: null,
          img: null,
        });
      }
    });

    preloadImages(imagesToPreload);

    const cardBackUrl = getCardBackUrl();
    gameBoard.replaceChildren();
    matchedPairs.replaceChildren();
    gameBoard.style.setProperty('--cols', String(cols));

    for (const card of shuffle(deck)) {
      const button = document.createElement('button');
      button.type = 'button';
      button.className = 'card';
      button.setAttribute('aria-label', 'Flip card');

      const img = document.createElement('img');
      img.src = cardBackUrl;
      img.width = 120;
      img.height = 120;
      img.alt = 'Face-down card';

      button.appendChild(img);
      button.addEventListener('click', () => handleCardClick(card));

      card.button = button;
      card.img = img;
      gameBoard.appendChild(button);
    }

    showScreen('game');
  }

  initIntroScreen();
  initGameControls();
  selectCardBack(CONFIG.cardBacks[0]);
  showScreen('intro');
})();
