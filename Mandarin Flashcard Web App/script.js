const STORAGE_KEY = "mandarinCardsHSK1";
const DAY = 24 * 60 * 60 * 1000;

const starterCards = [
  ["我", "wǒ", "I; me"],
  ["你", "nǐ", "you"],
  ["他", "tā", "he; him"],
  ["她", "tā", "she; her"],
  ["我们", "wǒmen", "we; us"],
  ["人", "rén", "person"],
  ["爸爸", "bàba", "dad"],
  ["妈妈", "māma", "mom"],
  ["儿子", "érzi", "son"],
  ["女儿", "nǚ'ér", "daughter"],
  ["朋友", "péngyou", "friend"],
  ["老师", "lǎoshī", "teacher"],
  ["学生", "xuésheng", "student"],
  ["同学", "tóngxué", "classmate"],
  ["医生", "yīshēng", "doctor"],
  ["谢谢", "xièxie", "thank you"],
  ["再见", "zàijiàn", "goodbye"],
  ["一", "yī", "one"],
  ["二", "èr", "two"],
  ["三", "sān", "three"],
  ["四", "sì", "four"],
  ["五", "wǔ", "five"],
  ["六", "liù", "six"],
  ["七", "qī", "seven"],
  ["八", "bā", "eight"],
  ["九", "jiǔ", "nine"],
  ["十", "shí", "ten"],
  ["几", "jǐ", "how many; a few"],
  ["多少", "duōshao", "how many; how much"],
  ["今天", "jīntiān", "today"],
  ["明天", "míngtiān", "tomorrow"],
  ["昨天", "zuótiān", "yesterday"],
  ["年", "nián", "year"],
  ["月", "yuè", "month; moon"],
  ["星期", "xīngqī", "week"],
  ["点", "diǎn", "o'clock"],
  ["现在", "xiànzài", "now"],
  ["上午", "shàngwǔ", "morning"],
  ["下午", "xiàwǔ", "afternoon"],
  ["时候", "shíhou", "time; moment"],
  ["是", "shì", "to be"],
  ["有", "yǒu", "to have"],
  ["吃", "chī", "to eat"],
  ["喝", "hē", "to drink"],
  ["看", "kàn", "to look; to watch"],
  ["听", "tīng", "to listen"],
  ["说", "shuō", "to speak; to say"],
  ["读", "dú", "to read"],
  ["写", "xiě", "to write"],
  ["学习", "xuéxí", "to study"],
  ["去", "qù", "to go"],
  ["来", "lái", "to come"],
  ["回", "huí", "to return"],
  ["买", "mǎi", "to buy"],
  ["开", "kāi", "to open; to drive"],
  ["坐", "zuò", "to sit"],
  ["住", "zhù", "to live"],
  ["做", "zuò", "to do; to make"],
  ["工作", "gōngzuò", "to work; job"],
  ["睡觉", "shuìjiào", "to sleep"],
  ["打电话", "dǎ diànhuà", "to make a phone call"],
  ["爱", "ài", "to love"],
  ["喜欢", "xǐhuan", "to like"],
  ["想", "xiǎng", "to want; to think"],
  ["认识", "rènshi", "to know (someone)"],
  ["叫", "jiào", "to be called"],
  ["会", "huì", "can; know how to"],
  ["能", "néng", "can; be able to"],
  ["好", "hǎo", "good; well"],
  ["大", "dà", "big"],
  ["小", "xiǎo", "small"],
  ["多", "duō", "many; much"],
  ["少", "shǎo", "few; little"],
  ["冷", "lěng", "cold"],
  ["热", "rè", "hot"],
  ["高兴", "gāoxìng", "happy"],
  ["漂亮", "piàoliang", "pretty"],
  ["水", "shuǐ", "water"],
  ["茶", "chá", "tea"],
  ["米饭", "mǐfàn", "cooked rice"],
  ["苹果", "píngguǒ", "apple"],
  ["水果", "shuǐguǒ", "fruit"],
  ["菜", "cài", "dish; vegetable"],
  ["书", "shū", "book"],
  ["字", "zì", "character; word"],
  ["汉语", "Hànyǔ", "Chinese (language)"],
  ["中国", "Zhōngguó", "China"],
  ["家", "jiā", "home; family"],
  ["学校", "xuéxiào", "school"],
  ["饭店", "fàndiàn", "restaurant; hotel"],
  ["商店", "shāngdiàn", "store"],
  ["医院", "yīyuàn", "hospital"],
  ["火车站", "huǒchēzhàn", "train station"],
  ["出租车", "chūzūchē", "taxi"],
  ["飞机", "fēijī", "airplane"],
  ["电脑", "diànnǎo", "computer"],
  ["电视", "diànshì", "television"],
  ["衣服", "yīfu", "clothes"],
  ["猫", "māo", "cat"],
  ["狗", "gǒu", "dog"]
];

function makeCard(hanzi, pinyin, english) {
  return {
    hanzi: hanzi,
    pinyin: pinyin,
    english: english,
    status: "dont-know",
    interval: 0,
    due: Date.now()
  };
}

function loadCards() {
  const saved = localStorage.getItem(STORAGE_KEY);
  if (saved) {
    return JSON.parse(saved);
  }
  return starterCards.map(([hanzi, pinyin, english]) => makeCard(hanzi, pinyin, english));
}

function saveCards() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(cards));
}

function makeElement(tag, className, text) {
  const element = document.createElement(tag);
  element.className = className;
  element.textContent = text;
  return element;
}

let cards = loadCards();

function setupPractice() {
  const flip = document.querySelector("#flip");
  const showPinyin = document.querySelector("#show-pinyin");
  const cardElement = document.querySelector(".card");
  const scene = document.querySelector(".card-scene");
  const buttons = document.querySelector(".answer-buttons");
  const progress = document.querySelector(".progress");

  let queue = cards.filter(card => card.due <= Date.now());
  let done = 0;

  function showCard() {
    cardElement.style.transition = "none";
    flip.checked = false;
    showPinyin.checked = false;
    cardElement.offsetHeight;
    cardElement.style.transition = "";

    if (queue.length === 0) {
      scene.style.display = "none";
      buttons.style.display = "none";
      progress.textContent = "No cards are due right now. Come back later or create new cards.";
      return;
    }

    const card = queue[0];
    progress.textContent = `Card ${done + 1} of ${done + queue.length}`;
    document.querySelector(".hanzi").textContent = card.hanzi;
    document.querySelector(".pinyin-text").textContent = card.pinyin;
    document.querySelector(".back-hanzi").textContent = card.hanzi;
    document.querySelector(".english").textContent = card.english;
  }

  function answer(status) {
    const card = queue.shift();
    card.status = status;

    if (status === "dont-know") {
      card.interval = 0;
      card.due = Date.now();
      queue.push(card);
    } else if (status === "kind-of") {
      card.interval = 1;
      card.due = Date.now() + DAY;
    } else {
      card.interval = Math.max(3, card.interval * 2);
      card.due = Date.now() + card.interval * DAY;
    }

    done++;
    saveCards();
    showCard();
  }

  ["dont-know", "kind-of", "know"].forEach(status => {
    document.querySelector(`.answer-btn.${status}`).addEventListener("click", () => answer(status));
  });

  document.querySelector(".audio-btn").addEventListener("click", () => {
    const speech = new SpeechSynthesisUtterance(queue[0].hanzi);
    speech.lang = "zh-CN";
    speechSynthesis.cancel();
    speechSynthesis.speak(speech);
  });

  showCard();
}

function setupReview() {
  document.querySelector(".page-heading p").textContent =
    `All ${cards.length} cards in your deck, grouped by how well you know them.`;

  document.querySelectorAll(".deck-group").forEach(group => {
    const status = ["dont-know", "kind-of", "know"].find(s => group.querySelector(".tag").classList.contains(s));
    const groupCards = cards.filter(card => card.status === status);

    group.querySelector(".group-count").textContent =
      `${groupCards.length} ${groupCards.length === 1 ? "card" : "cards"}`;

    group.querySelector(".tile-grid").replaceChildren(...groupCards.map(card => {
      const tile = makeElement("li", "tile", "");
      tile.append(
        makeElement("p", "tile-hanzi", card.hanzi),
        makeElement("p", "tile-pinyin", card.pinyin),
        makeElement("p", "tile-english", card.english)
      );
      return tile;
    }));
  });
}

function setupCreate() {
  const form = document.querySelector(".card-form");
  const recentList = document.querySelector(".recent-list");

  function showRecent() {
    recentList.replaceChildren(...cards.slice(-5).reverse().map(card => {
      const item = document.createElement("li");
      item.append(
        makeElement("span", "recent-hanzi", card.hanzi),
        makeElement("span", "recent-pinyin", card.pinyin),
        makeElement("span", "", card.english)
      );
      return item;
    }));
  }

  form.addEventListener("submit", event => {
    event.preventDefault();
    cards.push(makeCard(form.hanzi.value.trim(), form.pinyin.value.trim(), form.english.value.trim()));
    saveCards();
    form.reset();
    form.hanzi.focus();
    showRecent();
  });

  showRecent();
}

if (document.querySelector(".card-scene")) setupPractice();
if (document.querySelector(".deck-group")) setupReview();
if (document.querySelector(".card-form")) setupCreate();
