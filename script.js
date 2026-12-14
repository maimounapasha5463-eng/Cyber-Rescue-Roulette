
const missions=[
  {
    "label": "CYBERBULLYING",
    "short": [
      "CYBER",
      "BULLYING"
    ],
    "color": "#54c5e8",
    "icon": "💬",
    "scenarios": [
      {
        "title": "Hurtful Group Chat",
        "q": "A child is repeatedly bullied in a class group chat. Who should they speak to first?",
        "ar": "يتعرض طفل للتنمر باستمرار في مجموعة الصف. إلى من يلجأ أولاً؟",
        "opts": [
          "A trusted parent, teacher, or school counsellor",
          "The person sending the insults",
          "An unknown online account"
        ],
        "correct": 0,
        "explain": "Ask a trusted adult or school counsellor for support. Keep evidence and report abusive messages on the app; involve police if there are serious threats.",
        "optsAr": [
          "أحد الوالدين أو معلّم أو مرشد مدرسي موثوق",
          "الشخص الذي يرسل الإهانات",
          "حساب مجهول على الإنترنت"
        ]
      },
      {
        "title": "Embarrassing Photo",
        "q": "A student shares a classmate’s embarrassing photo. Who can help get it addressed?",
        "ar": "نشر طالب صورة محرجة لزميله. من يمكنه المساعدة في حل المشكلة؟",
        "opts": [
          "Only the person who posted it",
          "A trusted adult and the platform reporting team",
          "A random account promising to remove it"
        ],
        "correct": 1,
        "explain": "Tell a trusted adult and report the image to the platform. The school can help if students are involved; serious harassment can be reported to police.",
        "optsAr": [
          "الشخص الذي نشر الصورة فقط",
          "شخص بالغ موثوق وفريق الإبلاغ في المنصة",
          "حساب مجهول يعد بحذف الصورة"
        ]
      },
      {
        "title": "Friend Being Bullied",
        "q": "Your friend is afraid to tell anyone about online bullying. Who should you help them contact?",
        "ar": "صديقك خائف من إخبار أحد عن التنمر الإلكتروني. إلى من تساعده في اللجوء؟",
        "opts": [
          "The bully’s online friends",
          "Nobody; it must stay secret",
          "A trusted adult or school counsellor"
        ],
        "correct": 2,
        "explain": "Support your friend in speaking to an adult or school counsellor; do not share the hurtful posts.",
        "optsAr": [
          "أصدقاء الشخص المتنمّر على الإنترنت",
          "لا أحد، يجب أن يبقى الأمر سراً",
          "شخص بالغ موثوق أو المرشد المدرسي"
        ]
      }
    ]
  },
  {
    "label": "FAKE SHOP",
    "short": [
      "FAKE",
      "SHOP"
    ],
    "color": "#fec465",
    "icon": "🛒",
    "scenarios": [
      {
        "title": "Paid, No Delivery",
        "q": "You paid an online seller who disappeared. Where should you seek help?",
        "ar": "دفعت لمتجر إلكتروني ثم اختفى البائع. أين تطلب المساعدة؟",
        "opts": [
          "Send the seller another payment",
          "Your bank/payment provider and official fraud-reporting channels",
          "An unknown recovery agent"
        ],
        "correct": 1,
        "explain": "Keep order records. Contact your bank or payment provider promptly and report suspected fraud to police through official channels.",
        "optsAr": [
          "إرسال مبلغ آخر للبائع",
          "البنك أو مزوّد الدفع والجهات الرسمية للإبلاغ عن الاحتيال",
          "شخص مجهول يدّعي أنه يسترجع الأموال"
        ]
      },
      {
        "title": "Fake Luxury Deal",
        "q": "You think a shopping website is a scam but have not paid. Who can you check with?",
        "ar": "تشكّ في أن موقع تسوق احتيالي لكنك لم تدفع بعد. مع من تتحقق؟",
        "opts": [
          "The genuine retailer through its official website or customer service",
          "The suspicious site’s chat alone",
          "A stranger advertising cheap deals"
        ],
        "correct": 0,
        "explain": "Verify using official retailer channels and report deceptive listings to the platform. If you paid or shared payment details, contact your bank.",
        "optsAr": [
          "المتجر الأصلي عبر موقعه أو خدمة العملاء الرسمية",
          "المحادثة الموجودة في الموقع المشبوه فقط",
          "شخص غريب يروّج لعروض رخيصة"
        ]
      },
      {
        "title": "Fake Delivery Fee",
        "q": "A message says to pay an unexpected delivery fee, and you already entered card details. Who should you contact?",
        "ar": "وصلتك رسالة برسوم توصيل غير متوقعة وأدخلت بيانات بطاقتك. بمن تتواصل؟",
        "opts": [
          "The link sender",
          "A social-media commenter",
          "Your bank immediately, then report suspected fraud"
        ],
        "correct": 2,
        "explain": "Contact your bank immediately to protect your card; verify delivery via the courier’s official channels and report fraud where appropriate.",
        "optsAr": [
          "مُرسل الرابط",
          "شخص يعلّق على وسائل التواصل الاجتماعي",
          "البنك فوراً، ثم الإبلاغ عن الاحتيال المشتبه به"
        ]
      }
    ]
  },
  {
    "label": "ONLINE STRANGER",
    "short": [
      "ONLINE",
      "STRANGER"
    ],
    "color": "#b8a1ff",
    "icon": "👤",
    "scenarios": [
      {
        "title": "Secret Photos",
        "q": "An online stranger asks a child for private photos. Who can the child tell?",
        "ar": "طلب شخص غريب من طفل صوراً خاصة. لمن يستطيع الطفل أن يخبر؟",
        "opts": [
          "The stranger’s friends",
          "No one because it is a secret",
          "A parent or other trusted adult immediately"
        ],
        "correct": 2,
        "explain": "Tell a trusted adult immediately. Report the user through the platform and seek police help if there is exploitation, coercion, or threats.",
        "optsAr": [
          "أصدقاء الشخص الغريب",
          "لا أحد لأنه سر",
          "أحد الوالدين أو شخص بالغ موثوق فوراً"
        ]
      },
      {
        "title": "Meet Offline",
        "q": "A gaming contact asks a child to meet alone. Who should they consult?",
        "ar": "طلب شخص تعرّف إليه طفل في لعبة مقابلته وحده. من يستشيره؟",
        "opts": [
          "A parent or trusted guardian",
          "The online contact alone",
          "Another unknown player"
        ],
        "correct": 0,
        "explain": "A parent or guardian can assess the situation. Never secretly meet online strangers; contact police if there is a credible safety threat.",
        "optsAr": [
          "أحد الوالدين أو ولي أمر موثوق",
          "الشخص الذي تعرّف إليه عبر الإنترنت فقط",
          "لاعب آخر مجهول"
        ]
      },
      {
        "title": "Private Chat Pressure",
        "q": "A stranger keeps demanding a child’s phone number and home address. Who should help?",
        "ar": "يُلحّ شخص غريب على طفل ليعطيه رقم هاتفه وعنوان منزله. من يساعده؟",
        "opts": [
          "The stranger",
          "A trusted adult and the game platform’s report team",
          "A stranger offering online protection"
        ],
        "correct": 1,
        "explain": "A trusted adult can help block and report the account. Seek official assistance if harassment or threats continue.",
        "optsAr": [
          "الشخص الغريب",
          "شخص بالغ موثوق وفريق الإبلاغ في منصة اللعبة",
          "شخص غريب يعرض الحماية عبر الإنترنت"
        ]
      }
    ]
  },
  {
    "label": "OTP SCAM",
    "short": [
      "OTP",
      "SCAM"
    ],
    "color": "#ff9f86",
    "icon": "🔑",
    "scenarios": [
      {
        "title": "Bank OTP Request",
        "q": "A caller claims to be from your bank and asks for your OTP. Who should you contact to verify?",
        "ar": "اتصل شخص يدّعي أنه من البنك ويطلب رمز التحقق. مع من تتواصل للتأكد؟",
        "opts": [
          "Your bank through its official app or published number",
          "The caller asking for the OTP",
          "The number in the suspicious SMS"
        ],
        "correct": 0,
        "explain": "Contact your bank independently; never give an OTP to a caller. If fraud occurred, report it to the bank and police.",
        "optsAr": [
          "البنك عبر تطبيقه الرسمي أو رقمه المعلن",
          "المتصل الذي يطلب رمز التحقق",
          "الرقم الموجود في الرسالة المشبوهة"
        ]
      },
      {
        "title": "OTP Already Shared",
        "q": "You accidentally shared a bank OTP and see an unknown transaction. Who do you contact FIRST?",
        "ar": "شاركت رمز التحقق البنكي بالخطأ ولاحظت عملية مجهولة. بمن تتواصل أولاً؟",
        "opts": [
          "A stranger who says they can recover funds",
          "The message sender for a refund",
          "Your bank’s fraud team immediately"
        ],
        "correct": 2,
        "explain": "Contact your bank immediately to secure your account, then report the suspected crime to police via official UAE channels. Do not use 999 unless there is an emergency.",
        "optsAr": [
          "شخص غريب يدّعي أنه يستطيع استرجاع المال",
          "مُرسل الرسالة لطلب استرداد المبلغ",
          "فريق مكافحة الاحتيال في البنك فوراً"
        ]
      },
      {
        "title": "Police Impersonator",
        "q": "A caller pretending to be police asks for your UAE PASS code. Who can you contact safely?",
        "ar": "طلب متصل ينتحل صفة الشرطة رمز الدخول إلى الهوية الرقمية. بمن تتواصل بأمان؟",
        "opts": [
          "The caller who requested the code",
          "Official police channels to verify or report the attempt",
          "An online account offering verification"
        ],
        "correct": 1,
        "explain": "Never share codes. Verify with the police through independently found official channels and report suspicious impersonation.",
        "optsAr": [
          "المتصل الذي طلب الرمز",
          "قنوات الشرطة الرسمية للتحقق أو الإبلاغ عن المحاولة",
          "حساب على الإنترنت يعرض خدمة التحقق"
        ]
      }
    ]
  },
  {
    "label": "HACKED ACCOUNT",
    "short": [
      "HACKED",
      "ACCOUNT"
    ],
    "color": "#66deba",
    "icon": "🔒",
    "scenarios": [
      {
        "title": "Social Account Taken Over",
        "q": "Your social account has been hacked and is sending strange messages. Where should you ask for help?",
        "ar": "تم اختراق حسابك ويُرسل رسائل غريبة. أين تطلب المساعدة؟",
        "opts": [
          "Someone selling password recovery",
          "The platform’s official account-recovery and support service",
          "The hacker"
        ],
        "correct": 1,
        "explain": "Use the platform’s official recovery. Alert contacts and secure your email. Report criminal misuse or extortion to police.",
        "optsAr": [
          "شخص يبيع خدمات استرجاع كلمات المرور",
          "خدمة استرجاع الحساب والدعم الرسمية للمنصة",
          "الشخص الذي اخترق الحساب"
        ]
      },
      {
        "title": "Email Login Alert",
        "q": "Your email shows an unfamiliar login. Which support should you use?",
        "ar": "ظهر تسجيل دخول غريب في بريدك الإلكتروني. أي جهة تساعدك؟",
        "opts": [
          "Your email provider’s official security/support page",
          "A link sent by an unknown person",
          "Someone asking for your password"
        ],
        "correct": 0,
        "explain": "Use the email provider’s genuine account-security tools. Change credentials and remove unknown sessions; report suspected identity theft if needed.",
        "optsAr": [
          "صفحة الأمان أو الدعم الرسمية لمزوّد البريد الإلكتروني",
          "رابط أرسله شخص مجهول",
          "شخص يطلب كلمة مرورك"
        ]
      },
      {
        "title": "Hacker Demands Money",
        "q": "A hacker says they will return your account only if you pay. Who should you seek help from?",
        "ar": "يطلب المخترق مالاً مقابل إعادة حسابك. من تطلب منه المساعدة؟",
        "opts": [
          "The hacker’s friend",
          "An anonymous recovery expert",
          "The platform’s official support and police for extortion"
        ],
        "correct": 2,
        "explain": "Use official account recovery; preserve the demand as evidence and report extortion to police. Do not pay the hacker.",
        "optsAr": [
          "صديق المخترق",
          "خبير مجهول في استرجاع الحسابات",
          "الدعم الرسمي للمنصة والشرطة للإبلاغ عن الابتزاز"
        ]
      }
    ]
  },
  {
    "label": "ONLINE THREATS",
    "short": [
      "ONLINE",
      "THREATS"
    ],
    "color": "#f59ad0",
    "icon": "⚠",
    "scenarios": [
      {
        "title": "Threatened With Exposure",
        "q": "Someone threatens to publish private photos unless you pay. Who can help?",
        "ar": "يهدد شخص بنشر صور خاصة إن لم تدفع. من يستطيع مساعدتك؟",
        "opts": [
          "The blackmailer",
          "An anonymous negotiator",
          "A trusted adult and the police through official channels"
        ],
        "correct": 2,
        "explain": "Preserve relevant evidence, seek trusted support, and report blackmail to police. Call 999 if there is immediate physical danger.",
        "optsAr": [
          "الشخص الذي يبتزّك",
          "شخص مجهول يعرض التفاوض نيابةً عنك",
          "شخص بالغ موثوق والشرطة عبر القنوات الرسمية"
        ]
      },
      {
        "title": "Threat at School",
        "q": "An online person says they will come to school today to hurt someone. Who must be contacted?",
        "ar": "هدد شخص عبر الإنترنت بالحضور إلى المدرسة اليوم لإيذاء أحد. بمن يجب التواصل؟",
        "opts": [
          "School staff and police immediately; call 999 if danger is imminent",
          "Only the sender of the threat",
          "A random group chat"
        ],
        "correct": 0,
        "explain": "Tell school authorities and police immediately. If there is immediate danger, call 999 in the UAE.",
        "optsAr": [
          "إدارة المدرسة والشرطة فوراً، والاتصال بـ 999 إذا كان الخطر وشيكاً",
          "مُرسل التهديد فقط",
          "مجموعة دردشة عشوائية"
        ]
      },
      {
        "title": "Address Shared With Threat",
        "q": "Someone publishes your home address alongside a threat. Who should you ask for help?",
        "ar": "نشر شخص عنوان منزلك مع تهديد. إلى من تلجأ؟",
        "opts": [
          "The threatening account",
          "A trusted adult and police; emergency services if danger is immediate",
          "The person who reposted it"
        ],
        "correct": 1,
        "explain": "Tell trusted people, preserve relevant evidence, and contact police. Call 999 if you are in immediate danger.",
        "optsAr": [
          "الحساب الذي يهدّدك",
          "شخص بالغ موثوق والشرطة، والطوارئ إذا كان الخطر فورياً",
          "الشخص الذي أعاد نشر المعلومات"
        ]
      }
    ]
  }
];
const lastSeen=Array(missions.length).fill(-1);
function pickScenario(idx){const list=missions[idx].scenarios;let next=Math.floor(Math.random()*list.length);if(list.length>1&&next===lastSeen[idx])next=(next+1+Math.floor(Math.random()*(list.length-1)))%list.length;lastSeen[idx]=next;return {scenario:list[next],number:next+1};}
const canvas=document.getElementById('wheel'),ctx=canvas.getContext('2d'),N=missions.length,TAU=Math.PI*2;let angle=0,spinning=false,chosen=null;const spinBtn=document.getElementById('spin'),status=document.getElementById('status'),quiz=document.getElementById('quiz'),welcome=document.getElementById('welcome');
function draw(){const w=900,c=w/2,R=422;ctx.clearRect(0,0,w,w);ctx.save();ctx.translate(c,c);ctx.beginPath();ctx.arc(0,0,R+13,0,TAU);ctx.fillStyle='#f1f9ff';ctx.fill();for(let i=0;i<N;i++){let a=angle- Math.PI/2 +(i*TAU/N);ctx.beginPath();ctx.moveTo(0,0);ctx.arc(0,0,R,a,a+TAU/N);ctx.closePath();ctx.fillStyle=missions[i].color;ctx.fill();ctx.strokeStyle='#071b2f';ctx.lineWidth=8;ctx.stroke();ctx.save();ctx.rotate(a+TAU/N/2);ctx.translate(R*.62,0);ctx.rotate(Math.PI/2);ctx.textAlign='center';ctx.fillStyle='#071b2f';ctx.font='bold 60px system-ui';ctx.fillText(missions[i].icon,0,-25);ctx.font='900 29px system-ui';missions[i].short.forEach((s,j)=>ctx.fillText(s,0,28+j*36));ctx.restore()}ctx.beginPath();ctx.arc(0,0,63,0,TAU);ctx.fillStyle='#071b2f';ctx.fill();ctx.strokeStyle='#fff';ctx.lineWidth=8;ctx.stroke();ctx.fillStyle='#fff';ctx.font='bold 31px system-ui';ctx.textAlign='center';ctx.fillText('SPIN',0,10);ctx.restore()}draw();
function showMission(idx){chosen=idx;const group=missions[idx], picked=pickScenario(idx), m=picked.scenario;welcome.classList.add('hidden');quiz.classList.remove('hidden');document.getElementById('category').textContent='CYBER MISSION '+String(idx+1).padStart(2,'0')+' • '+group.label+' • QUESTION '+picked.number+'/3';document.getElementById('title').textContent=m.title;document.getElementById('question').textContent=m.q;document.getElementById('questionAr').textContent=m.ar;const choices=document.getElementById('choices');choices.replaceChildren();document.getElementById('feedback').classList.add('hidden');for(let i=0;i<3;i++){const b=document.createElement('button');b.className='choice';b.innerHTML='';const letter=document.createElement('span');letter.className='choice-letter';letter.textContent=String.fromCharCode(65+i)+'.';const labels=document.createElement('span');labels.className='choice-labels';const en=document.createElement('span');en.className='choice-en';en.textContent=m.opts[i];const ar=document.createElement('span');ar.className='choice-ar';ar.lang='ar';ar.dir='rtl';ar.textContent=m.optsAr[i];labels.append(en,ar);b.append(letter,labels);b.onclick=()=>{const buttons=[...choices.querySelectorAll('button')];buttons.forEach((x,j)=>{x.disabled=true;if(j===m.correct)x.classList.add('correct');else if(j===i)x.classList.add('wrong')});const f=document.getElementById('feedback');f.classList.remove('hidden');f.textContent=(i===m.correct?'✅ Great choice! ':'💡 Let’s learn! ')+m.explain;status.textContent='Mission complete! Give the family their Station 6 sticker.'};choices.append(b)}}
function spin(){if(spinning)return;spinning=true;spinBtn.disabled=true;welcome.classList.remove('hidden');quiz.classList.add('hidden');status.textContent='Spinning… who will you help?';const idx=Math.floor(Math.random()*N);const step=TAU/N;const normalized=((angle%TAU)+TAU)%TAU;const target=((TAU-(idx+.5)*step)%TAU);const delta=((target-normalized+TAU)%TAU)+TAU*(5+Math.floor(Math.random()*3));const start=performance.now(),duration=4600,from=angle;function tick(now){const t=Math.min(1,(now-start)/duration),ease=1-Math.pow(1-t,4);angle=from+delta*ease;draw();if(t<1)requestAnimationFrame(tick);else{angle=(angle%TAU+TAU)%TAU;draw();spinning=false;spinBtn.disabled=false;status.textContent='Landed on '+missions[idx].label+' — choose the safest answer!';showMission(idx)}}requestAnimationFrame(tick)}
spinBtn.addEventListener('click',spin);document.getElementById('reset').addEventListener('click',()=>{if(spinning)return;chosen=null;quiz.classList.add('hidden');welcome.classList.remove('hidden');status.textContent='Ready for the next family. Press SPIN!'});
