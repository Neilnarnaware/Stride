const EXERCISES = {
 'incline-press':['Incline dumbbell press','Chest · shoulders · triceps','Light dumbbells / incline bench','Keep feet supported and wrists above elbows. Lower slowly within a comfortable range.','Press upward without locking hard or arching your back.'],
 'chest-press':['Machine chest press','Chest · triceps','Chest press machine','Adjust the seat so handles sit near mid-chest.','Press forward smoothly and return under control.'],
 'cable-fly':['Cable fly','Chest','Cable station','Use a light setting and a soft bend in your elbows.','Bring hands together in front of your chest without stretching too far behind you.'],
 'shoulder-press':['Shoulder press (seated)','Shoulders · triceps','Light dumbbells / bench','Sit supported, keep ribs relaxed, and start near shoulder height.','Press upward comfortably; stop if the shoulder pinches.'],
 'lateral-raise':['Lateral raise','Shoulders','Light dumbbells','Stand tall with soft elbows and light resistance.','Raise arms toward shoulder height, only as far as comfortable.'],
 'pushdown':['Triceps pushdown','Triceps','Cable station','Keep elbows near your sides and shoulders relaxed.','Straighten elbows gently; return without swinging.'],
 'pulldown':['Lat pulldown','Upper back · biceps','Lat pulldown machine','Sit securely and hold the bar with a comfortable grip.','Pull toward the upper chest, never behind the neck.'],
 'supported-row':['Chest-supported row','Upper back · biceps','Incline bench / light dumbbells','Support your chest on the bench, with neck relaxed.','Draw elbows back smoothly; avoid shrugging.'],
 'cable-row':['Seated cable row','Upper back · biceps','Cable row machine','Sit upright with soft knees and neutral back.','Draw handles toward your ribs without rocking.'],
 'straight-pull':['Straight-arm pulldown','Upper back','Cable station','Use a light cable with a slight elbow bend.','Move hands toward thighs without leaning or forcing the shoulder.'],
 'rear-fly':['Rear-delt fly','Rear shoulders · upper back','Light dumbbells / supported bench','Support your chest and keep elbows slightly bent.','Open arms to the sides gently; avoid lifting beyond comfort.'],
 'curl':['Preacher curl (supported biceps curl)','Biceps','Light dumbbell / preacher bench','Support your upper arm and keep your wrist neutral.','Curl without swinging; do not force full elbow extension.'],
 'sit-stand':['Chair sit-to-stand','Legs · hips','Stable chair','Stand in front of a stable chair with feet comfortably apart.','Sit back gently and stand tall without bouncing. Skip if painful.'],
 'leg-press':['Leg press','Legs · hips','Leg press machine','Ask a coach to adjust the seat and demonstrate a comfortable range.','Use light resistance; keep knees aligned and avoid deep bending or locking.'],
 'leg-extension':['Leg extension','Front thighs','Leg extension machine','Set the pad and seat with a coach; use a comfortable range.','Lift and lower slowly, without snapping the knee straight.'],
 'leg-curl':['Seated leg curl','Back of thighs','Leg curl machine','Adjust the pad and support your back.','Bend knees slowly and return without jerking.'],
 'dead-bug':['Dead bug','Core coordination','Mat','Lie on your back, knees bent and arms up.','Slowly reach opposite arm and leg away only as far as you can stay comfortable.'],
 'wall-push':['Wall push-up','Chest · arms','Wall','Place hands on a stable wall around chest height.','Bend elbows and move toward the wall, then press away.'],
 'wall-slide':['Wall slide','Shoulder mobility','Wall','Stand comfortably against a wall; keep arms relaxed.','Slide arms upward within a comfortable range; do not force contact.'],
 'calf-raise':['Supported calf raise','Calves · balance','Stable support','Hold a stable surface for balance.','Rise onto the balls of your feet and lower gently.'],
 'bird-dog':['Bird dog','Core coordination','Mat','Start on hands and knees with a neutral back.','Reach opposite arm and leg only as far as comfortable; keep hips level.'],
 'walk':['Easy walk','General movement','Comfortable shoes','Choose an even, safe surface and a pace that feels easy.','Keep it conversational; stop if pain or dizziness occurs.'],
 'breathing':['Relaxed breathing','Recovery','Chair / mat','Sit or lie in a comfortable supported position.','Breathe normally and slowly, without holding your breath.']
};
Object.assign(EXERCISES, {
  "barbell-row": [
    "Barbell row",
    "Back · biceps",
    "Barbell / qualified coach",
    "Reference exercise: ask a coach to demonstrate the hip hinge and supported alternatives.",
    "Keep this as a reference if you have back or hip pain; use a chest-supported row instead until assessed."
  ],
  "barbell-squat": [
    "Barbell squat",
    "Legs · hips",
    "Squat rack / qualified coach",
    "Reference exercise: learn the unloaded pattern with a coach first.",
    "If hip, knee or back symptoms are present, skip this exercise until assessed; a comfortable chair sit-to-stand is an alternative."
  ],
  "rdl": [
    "Romanian deadlift",
    "Hamstrings · hips",
    "Barbell / qualified coach",
    "Reference exercise: a coach can demonstrate the hip hinge without load.",
    "Skip loaded hinges with hip or back symptoms until assessed."
  ],
  "cable-crunch": [
    "Cable crunch",
    "Core",
    "Cable station / qualified coach",
    "Reference exercise: a coach can demonstrate a comfortable setup.",
    "Avoid if it provokes back pain; dead bug is an alternative."
  ],
  "bike": [
    "Easy stationary cycling",
    "Cardio · general movement",
    "Stationary bike",
    "Adjust the seat with help so pedaling is comfortable.",
    "Choose an easy conversational pace; stop if symptoms occur."
  ],
  "elliptical": [
    "Easy elliptical",
    "Cardio · general movement",
    "Elliptical",
    "Ask staff to show you the controls and safe mounting.",
    "Move comfortably at an easy pace; skip if hip or knee pain occurs."
  ]
});
EXERCISES['shadow-boxing']=['Shadow boxing (non-contact)','Cardio · rhythm · coordination','Clear space; no equipment or contact','Use familiar easy movements only; avoid impact, weights, forceful twisting and fast pivots.','Choose optional spoken rhythm cues or footwork only. Stop if any movement hurts.'];
const ROUTINE = [
 {short:'Push',name:'Push',focus:'Chest, shoulders & triceps',kind:'Strength',desc:'Choose a few comfortable movements. Technique matters more than resistance.',items:['incline-press','chest-press','lateral-raise','pushdown'],optional:['cable-fly','shoulder-press']},
 {short:'Pull',name:'Pull technique',focus:'Back, rear shoulders & biceps',kind:'Light technique',desc:'Practice movements with very light resistance and plenty of rest. This is not a hard session.',items:['pulldown','supported-row','rear-fly','curl'],optional:['cable-row','straight-pull']},
 {short:'Legs',name:'Legs & core',focus:'Leg strength & coordination',kind:'Strength',desc:'Use comfortable ranges and supported exercises. Skip any movement that causes hip, knee or back pain.',items:['sit-stand','leg-curl','dead-bug'],optional:['leg-press','leg-extension']},
 {short:'Rest',name:'Rest day',focus:'Recovery',kind:'Rest',desc:'No scheduled training. Rest, eat regularly and enjoy your day.',items:[],optional:[]},
 {short:'Upper',name:'Upper body',focus:'Balanced push & pull',kind:'Strength',desc:'Repeat familiar movements with good control. Choose a few rather than trying to finish everything.',items:['chest-press','cable-row','lateral-raise','curl'],optional:['wall-push','pushdown']},
 {short:'Move',name:'Lower & mobility',focus:'Easy movement & balance',kind:'Light recovery',desc:'An optional gentle movement day, not a second hard leg workout. Rest instead if tired or sore.',items:['walk','calf-raise','bird-dog','wall-slide','breathing'],optional:[]},
 {short:'Rest',name:'Rest day',focus:'Recovery',kind:'Rest',desc:'No scheduled training. No need to make up missed sessions.',items:[],optional:[]}
];

// Source exercises are visible on the corresponding days. These four are reference-only, not prescribed.
const REFERENCE = {1:['barbell-row'],2:['barbell-squat','rdl','cable-crunch']};
const CARDIO = [
 'Optional easy walk, stationary cycling or non-contact shadow boxing if comfortable.',
 'Optional easy walk; technique work is enough on its own.',
 'Optional gentle warm-up; no extra cardio required.',
 'Rest day. No scheduled exercise or step target.',
 'Optional easy cycling, walking, elliptical or non-contact shadow boxing if comfortable.',
 'Optional easy walk, gentle cycling or light shadow-boxing rhythm, or rest instead.',
 'Rest day. No scheduled exercise or step target.'
];
const MEALS = [
  [
    "Monday",
    false,
    "Egg bhurji, roti and fruit",
    "Chicken curry, rice, cucumber and curd",
    "Roasted chana and fruit",
    "Dal, rice, mixed vegetables and chicken"
  ],
  [
    "Tuesday",
    false,
    "Oats with milk, banana and nuts",
    "Chicken wrap with vegetables and yogurt",
    "Fruit and a cheese sandwich",
    "Fish curry, rice and vegetables"
  ],
  [
    "Wednesday",
    false,
    "Poha, boiled eggs and fruit",
    "Rajma, rice, salad and curd",
    "Yogurt with fruit and nuts",
    "Chicken tikka, roti and vegetables"
  ],
  [
    "Thursday",
    true,
    "Vegetable poha, curd and fruit",
    "Chole, rice and cucumber salad",
    "Milk or yogurt with nuts and fruit",
    "Paneer bhurji, roti, dal and vegetables"
  ],
  [
    "Friday",
    false,
    "Egg omelet, toast and fruit",
    "Chicken pulao, vegetables and raita",
    "Peanut butter toast and banana",
    "Fish or chicken, potatoes and greens"
  ],
  [
    "Saturday",
    true,
    "Besan chilla, curd and fruit",
    "Rajma chawal, salad and curd",
    "Roasted chana and fruit",
    "Palak paneer, roti, dal and vegetables"
  ],
  [
    "Sunday",
    false,
    "Idli, sambar and fruit",
    "Chicken curry, roti, rice and salad",
    "Yogurt, fruit and nuts",
    "Egg curry, rice and mixed vegetables"
  ]
];

Object.assign(EXERCISES, {
  "pelvic-tilt": [
    "Supine pelvic tilt",
    "Pelvic mobility · awareness",
    "Mat / comfortable bed",
    "Lie on your back with knees comfortably bent and feet supported.",
    "Gently rock your pelvis through a small comfortable range, then return to a relaxed position. Do not force your back flat."
  ],
  "glute-bridge": [
    "Glute bridge",
    "Hips · glutes · core",
    "Mat",
    "Reference movement: lie on your back with knees bent and feet supported.",
    "If approved by your clinician, lift your hips a small comfortable amount and lower slowly without arching or straining. Skip if your hip or back hurts."
  ],
  "hip-flexor-stretch": [
    "Supported hip flexor stretch",
    "Hip mobility",
    "Stable wall / support",
    "Reference movement: stand with one foot slightly behind the other, holding a stable support.",
    "If approved by your clinician, shift gently forward until a mild stretch is felt. Avoid deep lunges, pinching and forced pelvic positions."
  ],
  "cat-cow": [
    "Cat-cow",
    "Spinal mobility · awareness",
    "Mat",
    "Start on hands and knees if this position is comfortable.",
    "Gently alternate a small rounding and easing of the back. Stay in a comfortable range and avoid forcing your neck or lower back."
  ]
});
const MOBILITY_IDS = ["pelvic-tilt","glute-bridge","dead-bug","bird-dog","hip-flexor-stretch","cat-cow","breathing"];
