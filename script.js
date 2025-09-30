// JavaScript
console.log('Hello world!');

const drawButton = document.querySelector('#drawButton');
const resultDisplay = document.querySelector('#resultDisplay');



const fortuneImages = {
  '大吉': 'images/seikou_syukufuku_man.png',
  '吉': 'images/lucky_yotsuba_clover_girl.png',
  '末吉': 'images/fantasy_kokopelli.png',
  '凶': 'images/akachan_cry.png',
  '大凶': 'images/waraningyou.png',
  '猋吉': 'images/fantasy_kerberos.png' // ←キーを「猋吉」に変更
};

function showFortune(result) {

  const img = document.getElementById('fortune-image');
  img.src = fortuneImages[result] || '';
  img.alt = result;
  img.style.display = img.src ? 'inline-block' : 'none';
}

drawButton.addEventListener('click', () => {
    // 0から1未満のランダムな数字を生成する
    const randomNumber = Math.random();

    console.log(randomNumber); // ランダムな数字をコンソールに表示する（確認用）

    // 既存のクラスを削除
    resultDisplay.className = '';
    document.body.className = '';

    // 0.15 未満だったら
    let result = '';
    if (randomNumber < 0.15) {
        result = '猋吉';
        document.body.classList.add('kerberos');
    } else if (randomNumber < 0.3) {
        result = '大吉';
        document.body.classList.add('daikichi');
    } else if (randomNumber < 0.5) {
        result = '吉';
        document.body.classList.add('kichi');
    } else if (randomNumber < 0.7) {
        result = '末吉';
        document.body.classList.add('suekichi');
    } else if (randomNumber < 0.8) {
        result = '凶';
        document.body.classList.add('kyo');
    } else {
        result = '大凶';
        document.body.classList.add('daikyo');
    }
    resultDisplay.textContent = result;
    showFortune(result); // ←ここで画像表示
});