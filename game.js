const board = document.querySelector('#board');
const score = document.querySelector('#score');
const faces = ['🍁','🌰','🍎','📷','🍂','🎃'];
const names = ['단풍잎','밤','사과','카메라','낙엽','호박'];
let first, timer, moves, pairs;
function status() {
  score.textContent = pairs === faces.length ? moves+'번 만에 모두 찾았어요!' : '찾은 짝 '+pairs+' / 6 · 시도 '+moves+'회';
}
function reveal(card) {
  if (timer || card.disabled) return;
  card.disabled = true;
  card.textContent = faces[card.dataset.face];
  card.setAttribute('aria-label',names[card.dataset.face]);
  if (!first) { first = card; return; }
  const other = first;
  first = null;
  moves++;
  if (card.dataset.face === other.dataset.face) {
    pairs++;
  } else {
    timer = setTimeout(() => {
      for (const item of [card, other]) closeCard(item);
      timer = null;
    }, 900);
  }
  status();
}
function closeCard(card) {
  card.textContent = '✦';
  card.disabled = false;
  card.setAttribute('aria-label',card.dataset.position+'번째 카드 뒤집기');
}
function start() {
  clearTimeout(timer);
  timer = first = null;
  pairs = moves = 0;
  const deck = [...faces.keys(), ...faces.keys()];
  for (let i=deck.length-1;i>0;i--) {
    const j=Math.floor(Math.random()*(i+1));
    [deck[i],deck[j]]=[deck[j],deck[i]];
  }
  board.replaceChildren();
  deck.forEach((face,i) => {
    const card=document.createElement('button');
    card.dataset.face=face;
    card.dataset.position=i+1;
    closeCard(card);
    card.addEventListener('click',()=>reveal(card));
    board.append(card);
  });
  status();
}
document.querySelector('#reset').addEventListener('click', start);
start();
