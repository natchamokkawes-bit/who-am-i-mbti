const questions = [

{
  q: "เวลาทำงานร่วมกับคนอื่น คุณมักจะ...",
  a: [
    {
      text: "ชอบเป็นคนเริ่มวางแผนและคุมภาพรวมของทีม",
      type: "entj"
    },
    {
      text: "คอยดูรายละเอียดและจัดการทุกอย่างให้เป็นระบบ",
      type: "istj"
    },
    {
      text: "พยายามดูแลความรู้สึกและบรรยากาศของทุกคน",
      type: "enfj"
    },
    {
      text: "เสนอไอเดียใหม่ ๆ ที่แตกต่างจากเดิม",
      type: "entp"
    }
  ]
},

{
  q: "เวลาคุณรู้สึกเหนื่อยจากงาน คุณมักจะ...",
  a: [
    {
      text: "อยู่เงียบ ๆ คนเดียวเพื่อจัดการความคิดตัวเอง",
      type: "infp"
    },
    {
      text: "หาอะไรสนุก ๆ ทำให้ตัวเองผ่อนคลาย",
      type: "esfp"
    },
    {
      text: "คิดวิเคราะห์ว่าสาเหตุจริง ๆ คืออะไร",
      type: "intj"
    },
    {
      text: "คุยกับคนที่ไว้ใจเพื่อระบายความรู้สึก",
      type: "isfj"
    }
  ]
},

{
  q: "เวลามีโอกาสใหม่เข้ามา คุณจะ...",
  a: [
    {
      text: "ตื่นเต้นและอยากลองทันที แม้ยังไม่รู้ผลลัพธ์ทั้งหมด",
      type: "estp"
    },
    {
      text: "ศึกษาข้อมูลและวางแผนก่อนเสมอ",
      type: "intp"
    },
    {
      text: "มองว่าเป็นโอกาสพัฒนาตัวเอง",
      type: "enfp"
    },
    {
      text: "เลือกสิ่งที่มั่นคงและปลอดภัยกว่า",
      type: "isfj"
    }
  ]
},

{
  q: "คนรอบตัวมักมองว่าคุณเป็นคนแบบไหน?",
  a: [
    {
      text: "จริงจังและพึ่งพาได้",
      type: "estj"
    },
    {
      text: "อบอุ่นและเข้าใจความรู้สึกคนอื่น",
      type: "infj"
    },
    {
      text: "รักอิสระและเป็นตัวของตัวเอง",
      type: "isfp"
    },
    {
      text: "ชอบสร้างสีสันและพลังบวก",
      type: "esfp"
    }
  ]
},

{
  q: "เวลาคุณต้องตัดสินใจเรื่องสำคัญ คุณมักจะ...",
  a: [
    {
      text: "ใช้เหตุผลและมองภาพรวมทั้งหมดก่อน",
      type: "intj"
    },
    {
      text: "เลือกจากความรู้สึกและสิ่งที่สบายใจที่สุด",
      type: "infp"
    },
    {
      text: "ถามความคิดเห็นจากคนที่ไว้ใจก่อน",
      type: "esfj"
    },
    {
      text: "เลือกสิ่งที่น่าสนใจและท้าทายมากกว่า",
      type: "estp"
    }
  ]
},

{
  q: "เวลาทำอะไรผิดพลาด คุณมักจะ...",
  a: [
    {
      text: "รีบแก้ไขและรับผิดชอบทันที",
      type: "estj"
    },
    {
      text: "เก็บไปคิดและทบทวนตัวเองเงียบ ๆ",
      type: "infj"
    },
    {
      text: "พยายามหาวิธีใหม่เพื่อไม่ให้ผิดซ้ำ",
      type: "entp"
    },
    {
      text: "ปล่อยตัวเองพักก่อนแล้วค่อยจัดการ",
      type: "isfp"
    }
  ]
},

{
  q: "เวลาคุณต้องเข้าสังคม คุณมักจะ...",
  a: [
    {
      text: "เริ่มคุยกับคนใหม่ได้ง่าย",
      type: "enfp"
    },
    {
      text: "ชอบอยู่กับกลุ่มเล็ก ๆ มากกว่า",
      type: "isfj"
    },
    {
      text: "สังเกตบรรยากาศก่อนเข้าร่วม",
      type: "intp"
    },
    {
      text: "ทำให้บรรยากาศสนุกและไม่น่าอึดอัด",
      type: "esfp"
    }
  ]
},

{
  q: "เวลามีงานหลายอย่างพร้อมกัน คุณจะ...",
  a: [
    {
      text: "จัดลำดับความสำคัญและลุยทีละอย่าง",
      type: "entj"
    },
    {
      text: "ค่อย ๆ ทำอย่างละเอียดเพื่อไม่ให้ผิดพลาด",
      type: "istj"
    },
    {
      text: "ขอความคิดเห็นหรือความช่วยเหลือจากทีม",
      type: "enfj"
    },
    {
      text: "ทำตามจังหวะและอารมณ์ของตัวเอง",
      type: "isfp"
    }
  ]
},

{
  q: "สิ่งที่ทำให้คุณมีความสุขมากที่สุดคือ...",
  a: [
    {
      text: "การประสบความสำเร็จตามเป้าหมาย",
      type: "entj"
    },
    {
      text: "การได้ใช้เวลากับคนที่รัก",
      type: "esfj"
    },
    {
      text: "การได้อยู่กับตัวเองอย่างสงบ",
      type: "infp"
    },
    {
      text: "การได้ลองอะไรใหม่ ๆ ที่น่าตื่นเต้น",
      type: "estp"
    }
  ]
},

{
  q: "ถ้ามีคนมาขอคำปรึกษา คุณมักจะ...",
  a: [
    {
      text: "ช่วยวิเคราะห์ปัญหาและหาทางออกให้",
      type: "intp"
    },
    {
      text: "รับฟังและให้กำลังใจอย่างเต็มที่",
      type: "infj"
    },
    {
      text: "เล่าประสบการณ์ตัวเองเพื่อช่วยอีกมุมหนึ่ง",
      type: "esfp"
    },
    {
      text: "ให้คำแนะนำตรง ๆ เพื่อแก้ปัญหาได้เร็วที่สุด",
      type: "estj"
    }
  ]
},

{
  q: "เวลาต้องแก้ปัญหาเฉพาะหน้า คุณมักจะ...",
  a: [
    {
      text: "ลงมือแก้ทันทีจากสถานการณ์ตรงหน้า",
      type: "istp"
    },
    {
      text: "คิดเป็นขั้นตอนก่อนเริ่ม",
      type: "intj"
    },
    {
      text: "ขอความคิดเห็นจากคนรอบตัว",
      type: "esfj"
    },
    {
      text: "ลองวิธีใหม่ ๆ ที่ไม่เคยทำ",
      type: "entp"
    }
  ]
},

{
  q: "เวลาคุณต้องทำงานภายใต้ความกดดัน คุณจะ...",
  a: [
    {
      text: "ยิ่งกดดันยิ่งมีแรงผลักดัน",
      type: "entj"
    },
    {
      text: "พยายามทำทุกอย่างให้รอบคอบที่สุด",
      type: "istj"
    },
    {
      text: "แอบเครียดแต่ยังพยายามดูแลคนอื่น",
      type: "enfj"
    },
    {
      text: "หาเวลาพักเพื่อจัดการอารมณ์ตัวเอง",
      type: "infp"
    }
  ]
},

{
  q: "เวลามีเวลาว่าง คุณมักจะ...",
  a: [
    {
      text: "ออกไปทำกิจกรรมหรือเจอผู้คน",
      type: "esfp"
    },
    {
      text: "ใช้เวลาอยู่กับงานอดิเรกเงียบ ๆ",
      type: "isfp"
    },
    {
      text: "หาความรู้หรือสิ่งใหม่ให้ตัวเอง",
      type: "intp"
    },
    {
      text: "วางแผนเป้าหมายในอนาคต",
      type: "intj"
    }
  ]
},

{
  q: "เวลาคนรอบตัวมีปัญหา คุณมักจะ...",
  a: [
    {
      text: "รีบเข้าไปช่วยหาทางแก้",
      type: "estj"
    },
    {
      text: "รับฟังอย่างตั้งใจและให้กำลังใจ",
      type: "isfj"
    },
    {
      text: "พยายามทำให้บรรยากาศดีขึ้น",
      type: "enfp"
    },
    {
      text: "วิเคราะห์ว่าปัญหาจริง ๆ คืออะไร",
      type: "istp"
    }
  ]
},

{
  q: "ในอนาคตคุณอยากเป็นคนแบบไหนมากที่สุด?",
  a: [
    {
      text: "คนที่ประสบความสำเร็จและเก่งขึ้นเรื่อย ๆ",
      type: "entj"
    },
    {
      text: "คนที่มีความสุขกับชีวิตในแบบของตัวเอง",
      type: "isfp"
    },
    {
      text: "คนที่ช่วยเหลือและเป็นพลังบวกให้คนอื่น",
      type: "enfj"
    },
    {
      text: "คนที่ได้ใช้ชีวิตอิสระและเต็มไปด้วยประสบการณ์ใหม่",
      type: "estp"
    }
  ]
}

];

let index = 0;
let score = {};
let selectedAnswers = [];

function startQuiz() {

  document.querySelector(".box").style.display =
    "block";

  const splash =
    document.getElementById("splash");

  splash.style.opacity = "0";

  setTimeout(() => {

    splash.style.display = "none";

  }, 500);

  showQuestion();
}

function showQuestion() {

  let q = questions[index];

  document.getElementById("question").innerText =
    q.q;

  let html = "";

  q.a.forEach(item => {

    html += `
      <button
        onclick="selectAnswer('${item.type}', this)">
        ${item.text}
      </button>
    `;
  });

  document.getElementById("answers").innerHTML =
    html;

  updateProgress();
}

function selectAnswer(type, btn) {

  selectedAnswers[index] = type;

  document.querySelectorAll("#answers button")
    .forEach(b => b.classList.remove("selected"));

  btn.classList.add("selected");
}

function nextQuestion() {

  if (!selectedAnswers[index]) {

    alert("กรุณาเลือกคำตอบก่อน 💖");
    return;
  }

  let current = selectedAnswers[index];

  score[current] =
    (score[current] || 0) + 1;

  index++;

  if (index < questions.length) {

    showQuestion();

  } else {

    showResult();
  }
}

function updateProgress() {

  let percent =
    (index / questions.length) * 100;

  document.getElementById("progress")
    .style.width = percent + "%";
}

function showResult() {

  document.querySelector(".box")
    .style.display = "none";

  let best =
    Object.keys(score).reduce((a, b) =>
      score[a] > score[b] ? a : b
    );
const animals = {
   entj: {
      name: "🦁 สิงโต — ENTJ",
      img: "https://upload.wikimedia.org/wikipedia/commons/7/73/Lion_waiting_in_Namibia.jpg",
      desc: "คุณเป็นผู้นำโดยธรรมชาติ มั่นใจ เด็ดขาด และกล้าตัดสินใจ คุณชอบความสำเร็จและมักผลักดันตัวเองไปข้างหน้าเสมอ"
    },

    intj: {
      name: "🐺 หมาป่า — INTJ",
      img: "https://gdb.voanews.com/8fca855c-753a-41d2-8874-e69fafcb747b_cx0_cy2_cw0_w1080_h608_s.jpg",
      desc: "คุณเป็นคนคิดลึก มีเหตุผล และวางแผนเก่ง ชอบความชัดเจนและมักมีเป้าหมายในชีวิตเสมอ"
    },

    entp: {
      name: "🦅 อินทรี — ENTP",
      img: "https://t1.blockdit.com/photos/2021/01/600a344a2dcab10cee05af58_800x0xcover_X9dWh6r2.jpg",
      desc: "คุณเป็นคนไอเดียเยอะ รักอิสระ ชอบลองสิ่งใหม่ และมักมองเห็นโอกาสที่คนอื่นไม่ทันสังเกต"
    },

    intp: {
      name: "🦉 นกฮูก — INTP",
      img: "https://cdn.pixabay.com/photo/2014/06/25/15/05/owl-377192_1280.jpg",
      desc: "คุณเป็นนักคิด ชอบวิเคราะห์และเรียนรู้สิ่งใหม่ ๆ มีโลกส่วนตัวสูงแต่เต็มไปด้วยความคิดสร้างสรรค์"
    },

    enfj: {
      name: "🦊 จิ้งจอก — ENFJ",
      img: "https://www.xinhuathai.com/wp-content/uploads/2023/03/CbkthzH007012_20230330_CBMFN0A007-scaled.jpg",
      desc: "คุณอบอุ่น มีเสน่ห์ และเข้าใจความรู้สึกคนอื่นได้ดี ชอบช่วยเหลือและสร้างกำลังใจให้คนรอบตัว"
    },

    infj: {
      name: "🐻 หมี — INFJ",
      img: "https://www.worldanimalprotection.or.th/cdn-cgi/image/width=800,format=auto,fit=cover/siteassets/article/1030291.jpg",
      desc: "คุณเป็นคนลึกซึ้ง อ่อนโยน และใส่ใจความรู้สึกของคนอื่นมาก เป็น safe zone ให้คนรอบตัวเสมอ"
    },

    enfp: {
      name: "🐬 โลมา — ENFP",
      img: "https://www.loveandaman.com/wp-content/uploads/2025/09/view-whale-swimming-sea.jpg",
      desc: "คุณสดใส ร่าเริง และเต็มไปด้วยพลังบวก ชอบค้นหาประสบการณ์ใหม่และสร้างความสุขให้คนรอบตัว"
    },

    infp: {
      name: "🦌 กวาง — INFP",
      img: "https://images.dmc.tv/wallpaper/raw/8196.jpg",
      desc: "คุณอ่อนโยน ลึกซึ้ง และมีโลกภายในที่สวยงาม คุณให้ความสำคัญกับความรู้สึกและความจริงใจ"
    },

    estj: {
      name: "🦫 บีเวอร์ — ESTJ",
      img: "https://upload.wikimedia.org/wikipedia/commons/6/6b/American_Beaver.jpg",
      desc: "คุณเป็นคนมีระเบียบ รับผิดชอบสูง และจัดการทุกอย่างได้ดี คนรอบตัวมักพึ่งพาคุณเสมอ"
    },

    istj: {
      name: "🐘 ช้าง — ISTJ",
      img: "https://static.thairath.co.th/media/dFQROr7oWzulq5Fa5LRHTKqPygxVCZouHIfNNAelgtCS6itBmiAiLLhqS22wN1PBQPf.jpg",
      desc: "คุณมั่นคง รอบคอบ และจริงจังกับสิ่งที่ทำ เป็นคนที่น่าเชื่อถือและซื่อสัตย์มาก"
    },

    esfj: {
      name: "🐼 แพนด้า — ESFJ",
      img: "https://themomentum.co/wp-content/uploads/2023/04/Thumbnail_AL-Panda_APR21.jpg",
      desc: "คุณเฟรนด์ลี่ อบอุ่น และชอบดูแลคนอื่น ทำให้คนรอบตัวรู้สึกสบายใจเสมอ"
    },

    isfj: {
      name: "🐰 กระต่าย — ISFJ",
      img: "https://du2j4cfd2qo0k.cloudfront.net/6cefdae7_e987_4cb0_8697_8cc5f6111eba_c2a68c1d26.png",
      desc: "คุณอ่อนโยน ใจดี และใส่ใจรายละเอียดเล็ก ๆ น้อย ๆ ของคนรอบตัวได้ดีมาก"
    },

    estp: {
      name: "🐯 เสือ — ESTP",
      img: "https://khaokheow.zoothailand.org/zoo_office/fileupload/encyclopedia_file/357.jpg",
      desc: "คุณกล้าลุย มั่นใจ และชอบความตื่นเต้น ชอบใช้ชีวิตแบบเต็มที่และไม่กลัวการเปลี่ยนแปลง"
    },

    istp: {
      name: "🐢 เต่า — ISTP",
      img: "https://www.seayoutomorrow.org/uploads/wysiwyg/files/Sea-Turtle-01.jpg",
      desc: "คุณสุขุม ชอบใช้เหตุผล และแก้ปัญหาเก่ง แม้จะดูนิ่งแต่จริง ๆ มีความสามารถมาก"
    },

    esfp: {
      name: "🐶 สุนัข — ESFP",
      img: "https://png.pngtree.com/thumb_back/fh260/background/20260313/pngtree-golden-retriever-puppy-sitting-on-grass-image_21564667.webp",
      desc: "คุณร่าเริง ขี้เล่น และเข้ากับคนง่าย ชอบสร้างเสียงหัวเราะและความสุขให้คนรอบตัว"
    },

    isfp: {
      name: "🐱 แมว — ISFP",
      img: "https://www.whiskas.co.th/sites/g/files/fnmzdf8221/files/2025-12/Persian.jpg",
      desc: "คุณอ่อนโยน มีเสน่ห์ และรักอิสระ ชอบใช้ชีวิตเรียบง่ายในแบบของตัวเอง"
    }

  };

  document.getElementById("result").innerHTML = `

    <div class="result-card">

      <img src="${animals[best].img}">

      <div class="result-title">
        ${animals[best].name}
      </div>

      <div class="result-desc">
        ${animals[best].desc}
      </div>

      <button
  class="restart-btn"
  onclick="restartQuiz()">

  เล่นอีกครั้ง 💖

</button>

    </div>
  `;
}
function restartQuiz(){

  index = 0;

  score = {};

  selectedAnswers = [];

  document.querySelector(".box").style.display = "block";

  document.getElementById("result").innerHTML = "";

  showQuestion();

  updateProgress();

}