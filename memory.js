(() => {
  'use strict';

  const CONFIG = {
    imagesBase: 'images/',
    soundsBase: 'sounds/',
    cardBackImage: 'starfish.jpg',
    minFeedbackMs: 700,
    welcome: {
      image: 'kelly dave intro.jpg',
      message: "LET'S PLAY MEMORY KELLY !!",
      sounds: [
        "sarah let's play memory.wav",
        "rachel let's play memory.wav",
      ],
    },
    youWin: {
      image: 'dave jenny.jpg',
      message: 'YOU WIN, KELLY !!!!!!!!!',
      sounds: [
        'jenny great job you got them all.wav',
        'jenny yeah you did it all.wav',
      ],
    },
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
          { name: 'Rachel', image: 'rachel.jpg', sound: 'rachel adam.wav' },
        ],
        pairedImage: 'rachel adam.jpg',
        pairedName: 'Rachel and Adam',
      },
      {
        cards: [
          { name: 'Brad', image: 'brad.jpg', sound: 'brad uncle.wav' },
          { name: 'Misha', image: 'misha.jpg', sound: 'misha ant.wav' },
        ],
        pairedImage: 'brad misha.jpg',
        pairedName: 'Brad and Misha',
      },
      {
        cards: [
          { name: 'Jenny', image: 'jenny.jpg', sound: 'jenny mommy.wav' },
          { name: 'Dave', image: 'dave.jpg', sound: 'dave dad.wav' },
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
  const scenarioGrid = document.getElementById('scenario-grid');
  const welcomePanel = document.getElementById('welcome-panel');
  const welcomeImage = document.getElementById('welcome-image');
  const welcomeMessage = document.getElementById('welcome-message');

  const gameScreen = document.getElementById('game-screen');
  const gameBoard = document.getElementById('game-board');
  const matchedPairs = document.getElementById('matched-pairs');

  const winScreen = document.getElementById('win-screen');
  const winImage = document.getElementById('win-image');
  const winMessage = document.getElementById('win-message');
  const playAgainButton = document.getElementById('play-again-button');

  const cardBackUrl = assetUrl(CONFIG.imagesBase, CONFIG.cardBackImage);

  let currentAudio = null;
  let firstFlippedCard = null;
  let remainingPairs = 0;
  let isBusy = false;

  function assetUrl(base, filename) {
    return base + encodeURIComponent(filename);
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

  function initIntroScreen() {
    welcomeImage.src = assetUrl(CONFIG.imagesBase, CONFIG.welcome.image);
    welcomeMessage.textContent = CONFIG.welcome.message;
    welcomePanel.addEventListener('click', () => {
      playClip(pickRandom(CONFIG.welcome.sounds));
    });

    for (const size of CONFIG.boardSizes) {
      const cardCount = size.rows * size.cols;
      const button = document.createElement('button');
      button.type = 'button';
      button.className = 'scenario-button';
      button.style.setProperty('--cols', String(size.cols));
      button.setAttribute('aria-label', `Play ${size.rows} by ${size.cols} game (${cardCount} cards)`);

      for (let i = 0; i < cardCount; i += 1) {
        const thumb = document.createElement('img');
        thumb.src = cardBackUrl;
        thumb.width = 20;
        thumb.height = 20;
        thumb.alt = '';
        button.appendChild(thumb);
      }

      button.addEventListener('click', () => startGame(size));
      scenarioGrid.appendChild(button);
    }
  }

  function initWinScreen() {
    winImage.src = assetUrl(CONFIG.imagesBase, CONFIG.youWin.image);
    winMessage.textContent = CONFIG.youWin.message;
    playAgainButton.addEventListener('click', () => {
      showScreen('intro');
      playClip(pickRandom(CONFIG.welcome.sounds));
    });
  }

  function flipCard(card, faceUp) {
    card.flipped = faceUp;
    card.img.src = faceUp ? assetUrl(CONFIG.imagesBase, card.image) : cardBackUrl;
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

    const firstCard = firstFlippedCard;
    firstFlippedCard = null;
    isBusy = true;

    try {
      if (card.pairId === firstCard.pairId) {
        await playClipAndWait(pickRandom(CONFIG.matchSounds));
        markCardMatched(firstCard);
        markCardMatched(card);
        addMatchedPairImage(card);
        remainingPairs -= 1;

        if (remainingPairs === 0) {
          await playClipAndWait(pickRandom(CONFIG.youWin.sounds));
          showScreen('win');
          playAgainButton.focus();
        }
      } else {
        await playClipAndWait(pickRandom(CONFIG.mismatchSounds));
        flipCard(firstCard, false);
        flipCard(card, false);
      }
    } finally {
      isBusy = false;
    }
  }

  function startGame({ rows, cols }) {
    stopCurrentAudio();
    firstFlippedCard = null;
    isBusy = false;

    const pairCount = (rows * cols) / 2;
    remainingPairs = pairCount;

    const chosenPairs = shuffle(CONFIG.pairs).slice(0, pairCount);
    const imagesToPreload = [];
    const deck = [];

    chosenPairs.forEach((pair, pairId) => {
      imagesToPreload.push(pair.pairedImage);
      for (const side of pair.cards) {
        imagesToPreload.push(side.image);
        deck.push({
          pairId,
          name: side.name,
          image: side.image,
          sound: side.sound,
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
  initWinScreen();
  showScreen('intro');
  playClip(pickRandom(CONFIG.welcome.sounds));
})();
