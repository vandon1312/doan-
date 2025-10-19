const songs = [
      { name: "Believer", file: "songs/believer.mp3", options: ["Believer", "Thunder", "Demons", "Radioactive"], answer: "Believer" },
      { name: "Faded", file: "songs/faded.mp3", options: ["Faded", "Alone", "Spectre", "Sing Me To Sleep"], answer: "Faded" },
      { name: "Counting Stars", file: "songs/countingstars.mp3", options: ["Counting Stars", "Apologize", "Let Her Go", "Demons"], answer: "Counting Stars" },
      { name: "Thunder", file: "songs/thunder.mp3", options: ["Thunder", "Believer", "Demons", "Radioactive"], answer: "Thunder" },
      { name: "Demons", file: "songs/demons.mp3", options: ["Demons", "Faded", "Memories", "Let Her Go"], answer: "Demons" },
      { name: "Cheap Thrills", file: "songs/cheapthrills.mp3", options: ["Cheap Thrills", "Chandelier", "Elastic Heart", "Titanium"], answer: "Cheap Thrills" },
      { name: "Shape of You", file: "songs/shapeofyou.mp3", options: ["Shape of You", "Perfect", "Photograph", "Thinking Out Loud"], answer: "Shape of You" },
      { name: "Let It Go", file: "songs/letitgo.mp3", options: ["Let It Go", "Into the Unknown", "Frozen Heart", "Do You Want to Build a Snowman"], answer: "Let It Go" },
      { name: "Sugar", file: "songs/sugar.mp3", options: ["Sugar", "Payphone", "Girls Like You", "Memories"], answer: "Sugar" },
      { name: "Señorita", file: "songs/senorita.mp3", options: ["Señorita", "Havana", "Stitches", "There's Nothing Holdin' Me Back"], answer: "Señorita" },
      { name: "Attention", file: "songs/attention.mp3", options: ["Attention", "We Don't Talk Anymore", "Light Switch", "One Call Away"], answer: "Attention" },
      { name: "Animals", file: "songs/animals.mp3", options: ["Animals", "Scared to Be Lonely", "In the Name of Love", "High on Life"], answer: "Animals" },
      { name: "On My Way", file: "songs/onmyway.mp3", options: ["On My Way", "Faded", "Alone", "The Spectre"], answer: "On My Way" },
      { name: "Stay", file: "songs/stay.mp3", options: ["Stay", "Ghost", "Peaches", "Let Me Down Slowly"], answer: "Stay" },
      { name: "Perfect", file: "songs/perfect.mp3", options: ["Perfect", "Photograph", "Shape of You", "Thinking Out Loud"], answer: "Perfect" },
      { name: "Memories", file: "songs/memories.mp3", options: ["Memories", "Sugar", "Girls Like You", "Payphone"], answer: "Memories" },
      { name: "Girls Like You", file: "songs/girlslikeyou.mp3", options: ["Girls Like You", "Payphone", "Sugar", "Memories"], answer: "Girls Like You" },
      { name: "Something Just Like This", file: "songs/somethingjustlikethis.mp3", options: ["Something Just Like This", "Closer", "Paris", "High"], answer: "Something Just Like This" },
      { name: "Friends", file: "songs/friends.mp3", options: ["Friends", "Happier", "Bad Liar", "Lovely"], answer: "Friends" },
      { name: "Stitches", file: "songs/stitches.mp3", options: ["Stitches", "Treat You Better", "Señorita", "Mercy"], answer: "Stitches" }
    ];

    // Chọn ngẫu nhiên 20 bài
    const selectedSongs = songs.sort(() => Math.random() - 0.5).slice(0, 20);

    let index = 0;
    let score = 0;
    let used = [];
    const player = document.getElementById("player");
    const optionsDiv = document.getElementById("options");
    const result = document.getElementById("result");
    const scoreDisplay = document.getElementById("score");
    const nextBtn = document.getElementById("nextBtn");
    const restartBtn = document.getElementById("restartBtn");

    function loadSong() {
  if (used.length === 20) {
    result.textContent = `🎉 Hết bài! Tổng điểm: ${score}/20`;
    result.style.color = "gold";
    nextBtn.style.display = "none";
    restartBtn.style.display = "inline-block";
    return;
  }

  let random;
  do {
    random = Math.floor(Math.random() * songs.length);
  } while (used.includes(random));
  used.push(random);
  index = random;

  const song = songs[index];
  player.src = song.file;
  player.play();
  optionsDiv.innerHTML = "";
  result.textContent = "";

  // 🔀 Random thứ tự đáp án
  const shuffledOptions = [...song.options].sort(() => Math.random() - 0.5);

  shuffledOptions.forEach(opt => {
    const btn = document.createElement("button");
    btn.className = "btn";
    btn.textContent = opt;
    btn.onclick = () => checkAnswer(opt, btn);
    optionsDiv.appendChild(btn);
  });

  changeBackground();
}

    function checkAnswer(opt, btn) {
      const correct = selectedSongs[index].answer;
      if (opt === correct) {
        score++;
        scoreDisplay.textContent = `Điểm: ${score}`;
        result.textContent = "✅ Chính xác!";
        result.style.color = "lightgreen";
        btn.style.background = "#8ef58e";
      } else {
        result.textContent = "❌ Sai rồi!";
        result.style.color = "red";
        btn.style.background = "#ff7070";
      }
      disableButtons();
    }

    function disableButtons() {
      document.querySelectorAll("#options .btn").forEach(b => (b.disabled = true));
    }

    function nextSong() {
      loadSong();
    }

    function restartGame() {
      score = 0;
      used = [];
      scoreDisplay.textContent = "Điểm: 0";
      nextBtn.style.display = "inline-block";
      restartBtn.style.display = "none";
      loadSong();
    }

    loadSong();