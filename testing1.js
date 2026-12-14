/***************** 
 * Testing1 *
 *****************/

import { core, data, sound, util, visual, hardware } from './lib/psychojs-2025.1.1.js';
const { PsychoJS } = core;
const { TrialHandler, MultiStairHandler } = data;
const { Scheduler } = util;
//some handy aliases as in the psychopy scripts;
const { abs, sin, cos, PI: pi, sqrt } = Math;
const { round } = util;


// store info about the experiment session:
let expName = 'testing1';  // from the Builder filename that created this script
let expInfo = {
    'participant': `${util.pad(Number.parseFloat(util.randint(0, 999999)).toFixed(0), 6)}`,
    'session': '001',
};
let PILOTING = util.getUrlParameters().has('__pilotToken');

// Start code blocks for 'Before Experiment'
var selectedAnswers = []; var answerBoxes_A; var boxE_A; var choiceE_A;
var selectedAnswers = []; var answerBoxes_B; var boxE_B; var choiceE_B;
var selectedAnswers = []; var answerBoxes_C; var boxE_C; var choiceE_C;
var questionTransitionSnapshot = null;
var questionTransitionOverlay = null;
const questionTransitionDuration = 0.4;

async function captureQuestionTransition() {
  const renderer = psychoJS.window._renderer;
  if (!renderer || !renderer.plugins || !renderer.plugins.extract) {
    throw new Error('PsychoJS renderer does not support question transition snapshots.');
  }
  const canvas = renderer.plugins.extract.canvas(psychoJS.window._rootContainer);
  const image = new Image();
  await new Promise((resolve, reject) => {
    image.onload = resolve;
    image.onerror = reject;
    image.src = canvas.toDataURL('image/png');
  });
  questionTransitionSnapshot = image;
}

function startQuestionTransition() {
  if (questionTransitionSnapshot === null) {
    return null;
  }
  const overlay = new visual.ImageStim({
    win: psychoJS.window,
    name: 'questionTransitionOverlay',
    image: questionTransitionSnapshot,
    units: 'pix',
    pos: [0, 0],
    size: psychoJS.window._size,
    depth: -100000,
    opacity: 1.0,
    autoLog: false
  });
  overlay.setAutoDraw(true);
  questionTransitionSnapshot = null;
  return overlay;
}

function updateQuestionTransition(overlay, time) {
  if (overlay === null) {
    return null;
  }
  overlay.opacity = Math.max(0, 1 - time / questionTransitionDuration);
  if (time >= questionTransitionDuration) {
    overlay.setAutoDraw(false);
    overlay.release();
    return null;
  }
  return overlay;
}
// init psychoJS:
const psychoJS = new PsychoJS({
  debug: true
});

// open window:
psychoJS.openWindow({
  fullscr: true,
  color: new util.Color([0.3255, 0.3255, 0.3255]),
  units: 'norm',
  waitBlanking: true,
  backgroundImage: '',
  backgroundFit: 'none',
});
// schedule the experiment:
psychoJS.schedule(psychoJS.gui.DlgFromDict({
  dictionary: expInfo,
  title: expName
}));

const flowScheduler = new Scheduler(psychoJS);
const dialogCancelScheduler = new Scheduler(psychoJS);
psychoJS.scheduleCondition(function() { return (psychoJS.gui.dialogComponent.button === 'OK'); },flowScheduler, dialogCancelScheduler);

// flowScheduler gets run if the participants presses OK
flowScheduler.add(updateInfo); // add timeStamp
flowScheduler.add(experimentInit);
flowScheduler.add(instructionsRoutineBegin());
flowScheduler.add(instructionsRoutineEachFrame());
flowScheduler.add(instructionsRoutineEnd());
flowScheduler.add(sampleVideoRoutineBegin());
flowScheduler.add(sampleVideoRoutineEachFrame());
flowScheduler.add(sampleVideoRoutineEnd());
const sampleQuestionsTrialsLoopScheduler = new Scheduler(psychoJS);
flowScheduler.add(sampleQuestionsTrialsLoopBegin(sampleQuestionsTrialsLoopScheduler));
flowScheduler.add(sampleQuestionsTrialsLoopScheduler);
flowScheduler.add(sampleQuestionsTrialsLoopEnd);


flowScheduler.add(intstructionforRealVideoRoutineBegin());
flowScheduler.add(intstructionforRealVideoRoutineEachFrame());
flowScheduler.add(intstructionforRealVideoRoutineEnd());
flowScheduler.add(videoAssignmentRoutineBegin());
flowScheduler.add(videoAssignmentRoutineEachFrame());
flowScheduler.add(videoAssignmentRoutineEnd());
flowScheduler.add(videoRoutineBegin());
flowScheduler.add(videoRoutineEachFrame());
flowScheduler.add(videoRoutineEnd());
const trialsLoopScheduler = new Scheduler(psychoJS);
flowScheduler.add(trialsLoopBegin(trialsLoopScheduler));
flowScheduler.add(trialsLoopScheduler);
flowScheduler.add(trialsLoopEnd);


const trials_2LoopScheduler = new Scheduler(psychoJS);
flowScheduler.add(trials_2LoopBegin(trials_2LoopScheduler));
flowScheduler.add(trials_2LoopScheduler);
flowScheduler.add(trials_2LoopEnd);


const trials_3LoopScheduler = new Scheduler(psychoJS);
flowScheduler.add(trials_3LoopBegin(trials_3LoopScheduler));
flowScheduler.add(trials_3LoopScheduler);
flowScheduler.add(trials_3LoopEnd);


flowScheduler.add(instructionLikertRoutineBegin());
flowScheduler.add(instructionLikertRoutineEachFrame());
flowScheduler.add(instructionLikertRoutineEnd());
const likertLoopLoopScheduler = new Scheduler(psychoJS);
flowScheduler.add(likertLoopLoopBegin(likertLoopLoopScheduler));
flowScheduler.add(likertLoopLoopScheduler);
flowScheduler.add(likertLoopLoopEnd);


const trials_4LoopScheduler = new Scheduler(psychoJS);
flowScheduler.add(trials_4LoopBegin(trials_4LoopScheduler));
flowScheduler.add(trials_4LoopScheduler);
flowScheduler.add(trials_4LoopEnd);


flowScheduler.add(endRoutineBegin());
flowScheduler.add(endRoutineEachFrame());
flowScheduler.add(endRoutineEnd());
flowScheduler.add(quitPsychoJS, 'Thank you for your patience.', true);

// quit if user presses Cancel in dialog box:
dialogCancelScheduler.add(quitPsychoJS, 'Thank you for your patience.', false);

psychoJS.start({
  expName: expName,
  expInfo: expInfo,
  resources: [
    // resources:
    {'name': 'samplequestions.xlsx', 'path': 'samplequestions.xlsx'},
    {'name': 'questionA.xlsx', 'path': 'questionA.xlsx'},
    {'name': 'questionB.xlsx', 'path': 'questionB.xlsx'},
    {'name': 'questionC.xlsx', 'path': 'questionC.xlsx'},
    {'name': 'likert_items.xlsx', 'path': 'likert_items.xlsx'},
    {'name': 'DQ.xlsx', 'path': 'DQ.xlsx'},
    {'name': '3_with_jump.mp4', 'path': '3_with_jump.mp4'},
  ]
});

psychoJS.experimentLogger.setLevel(core.Logger.ServerLevel.INFO);


var currentLoop;
var frameDur;
async function updateInfo() {
  currentLoop = psychoJS.experiment;  // right now there are no loops
  expInfo['date'] = util.MonotonicClock.getDateStr();  // add a simple timestamp
  expInfo['expName'] = expName;
  expInfo['psychopyVersion'] = '2025.1.1';
  expInfo['OS'] = window.navigator.platform;


  // store frame rate of monitor if we can measure it successfully
  expInfo['frameRate'] = psychoJS.window.getActualFrameRate();
  if (typeof expInfo['frameRate'] !== 'undefined')
    frameDur = 1.0 / Math.round(expInfo['frameRate']);
  else
    frameDur = 1.0 / 60.0; // couldn't get a reliable measure so guess

  // add info from the URL:
  util.addInfoFromUrl(expInfo);
  

  
  psychoJS.experiment.dataFileName = (("." + "/") + `data/${expInfo["participant"]}_${expName}_${expInfo["date"]}`);
  psychoJS.experiment.field_separator = '\t';


  return Scheduler.Event.NEXT;
}


var instructionsClock;
var instruction_header;
var instruction_text;
var instruct_resp;
var nextButton_instructions;
var sampleVideoClock;
var samplevideoClock;
var samplevideo;
var nextbuttonSample;
var SampleQuestionsClock;
var nextSampleQuestion;
var samplequestionA;
var sampleBoxA;
var samplequestionchoiceA;
var sampleBoxB;
var samplequestionchoiceB;
var sampleBoxC;
var samplequestionchoiceC;
var sampleBoxD;
var samplequestionchoiceD;
var sampleQuestionMouse;
var intstructionforRealVideoClock;
var rv_text;
var next_rv;
var videoAssignmentClock;
var videoClock;
var movieClock;
var movie;
var nextVideo;
var rq_text_2;
var QuizAClock;
var boxE_A;
var choiceE_A;
var nextQuizA;
var questionAText;
var boxA;
var choiceA;
var boxB;
var choiceB;
var boxC;
var choiceC;
var boxD;
var choiceD;
var mouse_2;
var QuizBClock;
var boxE_B;
var choiceE_B;
var nextQuizB;
var questionBText;
var boxA_2;
var choiceA_2;
var boxB_2;
var choiceB_2;
var boxC_2;
var choiceC_2;
var boxD_2;
var choiceD_2;
var mouse_3;
var QuizCClock;
var boxE_C;
var choiceE_C;
var nextQuizC;
var questionCText;
var boxA_3;
var choiceA_3;
var boxB_3;
var choiceB_3;
var boxC_3;
var choiceC_3;
var boxD_3;
var choiceD_3;
var mouse_4;
var instructionLikertClock;
var lr_text;
var next_lr;
var likertClock;
var likertText;
var likert_slider;
var nextButton;
var instruction_slider;
var demographicQuizClock;
var nextDemo;
var questionDemo;
var box1;
var choiceA_demo;
var box2;
var choiceB_demo;
var box3;
var choiceC_demo;
var box4;
var choiceD_demo;
var mouse_5;
var endClock;
var ending_text;
var globalClock;
var routineTimer;
async function experimentInit() {
  // Initialize components for Routine "instructions"
  instructionsClock = new util.Clock();
  instruction_header = new visual.TextBox({
    win: psychoJS.window,
    name: 'instruction_header',
    text: 'INSTRUCTIONS',
    placeholder: 'Type here...',
    font: 'Arial',
    pos: [0, 0.65], 
    draggable: false,
    letterHeight: 0.15,
    lineSpacing: 1.0,
    size: [1.85, 0.5],  units: undefined, 
    ori: 0.0,
    color: "'#000000'", colorSpace: 'rgb',
    fillColor: undefined, borderColor: undefined,
    languageStyle: 'LTR',
    bold: true, italic: false,
    opacity: undefined,
    padding: 0.0,
    alignment: 'center',
    overflow: 'visible',
    editable: false,
    multiline: true,
    anchor: 'center',
    depth: -1.0 
  });
  
  instruction_text = new visual.TextBox({
    win: psychoJS.window,
    name: 'instruction_text',
    text: 'In this study, you will:\n\n1. Watch a short sample video.\n2. Answer sample questions.\n3. Watch an educational video.\n4. Answer a series of questions about what you watched.\n5. Answer a few questions about your experience.\n6. Answer a short form about your age, gender, and education.\n\n',
    placeholder: 'Type here...',
    font: 'Arial',
    pos: [0, (- 0.15)], 
    draggable: false,
    letterHeight: 0.1,
    lineSpacing: 1.0,
    size: [1.85, 0.5],  units: undefined, 
    ori: 0.0,
    color: "'#000000'", colorSpace: 'rgb',
    fillColor: undefined, borderColor: undefined,
    languageStyle: 'LTR',
    bold: false, italic: false,
    opacity: undefined,
    padding: 0.0,
    alignment: 'center-left',
    overflow: 'visible',
    editable: false,
    multiline: true,
    anchor: 'center',
    depth: -2.0 
  });
  
  instruct_resp = new core.Keyboard({psychoJS: psychoJS, clock: new util.Clock(), waitForStart: true});
  
  nextButton_instructions = new visual.ButtonStim({
    win: psychoJS.window,
    name: 'nextButton_instructions',
    text: 'Next >>',
    font: 'Arial',
    pos: [0.8, (- 0.75)],
    size: [0.18, 0.15],
    padding: null,
    anchor: 'center',
    ori: 0.0,
    units: psychoJS.window.units,
    color: [(- 1.0), (- 1.0), (- 1.0)],
    fillColor: [1.0, 1.0, 1.0],
    borderColor: null,
    colorSpace: 'rgb',
    borderWidth: 0.0,
    opacity: null,
    depth: -4,
    letterHeight: 0.05,
    bold: true,
    italic: false,
  });
  nextButton_instructions.clock = new util.Clock();
  
  // Initialize components for Routine "sampleVideo"
  sampleVideoClock = new util.Clock();
  samplevideoClock = new util.Clock();
  samplevideo = new visual.MovieStim({
    win: psychoJS.window,
    movie: '3_with_jump.mp4',
    name: 'samplevideo',
    units: psychoJS.window.units,
    pos: [0, 0],
    anchor: 'center',
    size: [0.5, 0.5],
    ori: 0.0,
    opacity: null,
    loop: false,
    noAudio: false,
    depth: 0
  })
  nextbuttonSample = new visual.ButtonStim({
    win: psychoJS.window,
    name: 'nextbuttonSample',
    text: 'Next >>',
    font: 'Arial',
    pos: [0.8, (- 0.75)],
    size: [0.18, 0.15],
    padding: null,
    anchor: 'center',
    ori: 0.0,
    units: psychoJS.window.units,
    color: [(- 1.0), (- 1.0), (- 1.0)],
    fillColor: [1.0, 1.0, 1.0],
    borderColor: null,
    colorSpace: 'rgb',
    borderWidth: 0.0,
    opacity: null,
    depth: -1,
    letterHeight: 0.05,
    bold: true,
    italic: false,
  });
  nextbuttonSample.clock = new util.Clock();
  
  // Initialize components for Routine "SampleQuestions"
  SampleQuestionsClock = new util.Clock();
  nextSampleQuestion = new visual.ButtonStim({
    win: psychoJS.window,
    name: 'nextSampleQuestion',
    text: 'Next >>',
    font: 'Arial',
    pos: [0.8, (- 0.75)],
    size: [0.18, 0.15],
    padding: null,
    anchor: 'center',
    ori: 0.0,
    units: psychoJS.window.units,
    color: [(- 1.0), (- 1.0), (- 1.0)],
    fillColor: [1.0, 1.0, 1.0],
    borderColor: null,
    colorSpace: 'rgb',
    borderWidth: 0.0,
    opacity: null,
    depth: -3,
    letterHeight: 0.05,
    bold: true,
    italic: false,
  });
  nextSampleQuestion.clock = new util.Clock();
  
  samplequestionA = new visual.TextBox({
    win: psychoJS.window,
    name: 'samplequestionA',
    text: '',
    placeholder: 'Type here...',
    font: 'Arial',
    pos: [0, 0.35], 
    draggable: false,
    letterHeight: 0.05,
    lineSpacing: 1.0,
    size: [0.6, 0.5],  units: undefined, 
    ori: 0.0,
    color: [(- 1.0), (- 1.0), (- 1.0)], colorSpace: 'rgb',
    fillColor: undefined, borderColor: undefined,
    languageStyle: 'LTR',
    bold: false, italic: false,
    opacity: undefined,
    padding: 0.0,
    alignment: 'center',
    overflow: 'visible',
    editable: false,
    multiline: true,
    anchor: 'center',
    depth: -4.0 
  });
  
  sampleBoxA = new visual.Rect ({
    win: psychoJS.window, name: 'sampleBoxA', 
    width: [1, 0.12][0], height: [1, 0.12][1],
    ori: 0.0, 
    pos: [0, 0.1], 
    draggable: false, 
    anchor: 'center', 
    lineWidth: 1.0, 
    lineColor: new util.Color('white'), 
    fillColor: new util.Color('white'), 
    colorSpace: 'rgb', 
    opacity: undefined, 
    depth: -5, 
    interpolate: true, 
  });
  
  samplequestionchoiceA = new visual.TextBox({
    win: psychoJS.window,
    name: 'samplequestionchoiceA',
    text: '',
    placeholder: 'Type here...',
    font: 'Arial',
    pos: [0, 0.1], 
    draggable: false,
    letterHeight: 0.05,
    lineSpacing: 1.0,
    size: [0.5, 0.5],  units: undefined, 
    ori: 0.0,
    color: [(- 1.0), (- 1.0), (- 1.0)], colorSpace: 'rgb',
    fillColor: undefined, borderColor: undefined,
    languageStyle: 'LTR',
    bold: false, italic: false,
    opacity: undefined,
    padding: 0.0,
    alignment: 'center',
    overflow: 'visible',
    editable: false,
    multiline: true,
    anchor: 'center',
    depth: -6.0 
  });
  
  sampleBoxB = new visual.Rect ({
    win: psychoJS.window, name: 'sampleBoxB', 
    width: [1, 0.12][0], height: [1, 0.12][1],
    ori: 0.0, 
    pos: [0, (- 0.05)], 
    draggable: false, 
    anchor: 'center', 
    lineWidth: 1.0, 
    lineColor: new util.Color('white'), 
    fillColor: new util.Color('white'), 
    colorSpace: 'rgb', 
    opacity: undefined, 
    depth: -7, 
    interpolate: true, 
  });
  
  samplequestionchoiceB = new visual.TextBox({
    win: psychoJS.window,
    name: 'samplequestionchoiceB',
    text: '',
    placeholder: 'Type here...',
    font: 'Arial',
    pos: [0, (- 0.05)], 
    draggable: false,
    letterHeight: 0.05,
    lineSpacing: 1.0,
    size: [0.5, 0.5],  units: undefined, 
    ori: 0.0,
    color: [(- 1.0), (- 1.0), (- 1.0)], colorSpace: 'rgb',
    fillColor: undefined, borderColor: undefined,
    languageStyle: 'LTR',
    bold: false, italic: false,
    opacity: undefined,
    padding: 0.0,
    alignment: 'center',
    overflow: 'visible',
    editable: false,
    multiline: true,
    anchor: 'center',
    depth: -8.0 
  });
  
  sampleBoxC = new visual.Rect ({
    win: psychoJS.window, name: 'sampleBoxC', 
    width: [1, 0.12][0], height: [1, 0.12][1],
    ori: 0.0, 
    pos: [0, (- 0.2)], 
    draggable: false, 
    anchor: 'center', 
    lineWidth: 1.0, 
    lineColor: new util.Color('white'), 
    fillColor: new util.Color('white'), 
    colorSpace: 'rgb', 
    opacity: undefined, 
    depth: -9, 
    interpolate: true, 
  });
  
  samplequestionchoiceC = new visual.TextBox({
    win: psychoJS.window,
    name: 'samplequestionchoiceC',
    text: '',
    placeholder: 'Type here...',
    font: 'Arial',
    pos: [0, (- 0.2)], 
    draggable: false,
    letterHeight: 0.05,
    lineSpacing: 1.0,
    size: [0.5, 0.5],  units: undefined, 
    ori: 0.0,
    color: [(- 1.0), (- 1.0), (- 1.0)], colorSpace: 'rgb',
    fillColor: undefined, borderColor: undefined,
    languageStyle: 'LTR',
    bold: false, italic: false,
    opacity: undefined,
    padding: 0.0,
    alignment: 'center',
    overflow: 'visible',
    editable: false,
    multiline: true,
    anchor: 'center',
    depth: -10.0 
  });
  
  sampleBoxD = new visual.Rect ({
    win: psychoJS.window, name: 'sampleBoxD', 
    width: [1, 0.12][0], height: [1, 0.12][1],
    ori: 0.0, 
    pos: [0, (- 0.35)], 
    draggable: false, 
    anchor: 'center', 
    lineWidth: 1.0, 
    lineColor: new util.Color('white'), 
    fillColor: new util.Color('white'), 
    colorSpace: 'rgb', 
    opacity: undefined, 
    depth: -11, 
    interpolate: true, 
  });
  
  samplequestionchoiceD = new visual.TextBox({
    win: psychoJS.window,
    name: 'samplequestionchoiceD',
    text: '',
    placeholder: 'Type here...',
    font: 'Arial',
    pos: [0, (- 0.35)], 
    draggable: false,
    letterHeight: 0.05,
    lineSpacing: 1.0,
    size: [0.5, 0.5],  units: undefined, 
    ori: 0.0,
    color: [(- 1.0), (- 1.0), (- 1.0)], colorSpace: 'rgb',
    fillColor: undefined, borderColor: undefined,
    languageStyle: 'LTR',
    bold: false, italic: false,
    opacity: undefined,
    padding: 0.0,
    alignment: 'center',
    overflow: 'visible',
    editable: false,
    multiline: true,
    anchor: 'center',
    depth: -12.0 
  });
  
  sampleQuestionMouse = new core.Mouse({
    win: psychoJS.window,
  });
  sampleQuestionMouse.mouseClock = new util.Clock();
  // Initialize components for Routine "intstructionforRealVideo"
  intstructionforRealVideoClock = new util.Clock();
  rv_text = new visual.TextBox({
    win: psychoJS.window,
    name: 'rv_text',
    text: 'You will now watch a 15 minutes educational video.\n\nPlease click on "Next>>" button to start.',
    placeholder: 'Type here...',
    font: 'Arial',
    pos: [0, (- 0.1)], 
    draggable: false,
    letterHeight: 0.08,
    lineSpacing: 1.0,
    size: [1.8, 0.5],  units: undefined, 
    ori: 0.0,
    color: "'#000000'", colorSpace: 'rgb',
    fillColor: undefined, borderColor: undefined,
    languageStyle: 'LTR',
    bold: false, italic: false,
    opacity: undefined,
    padding: 0.0,
    alignment: 'center',
    overflow: 'visible',
    editable: false,
    multiline: true,
    anchor: 'center',
    depth: 0.0 
  });
  
  next_rv = new visual.ButtonStim({
    win: psychoJS.window,
    name: 'next_rv',
    text: 'Next >>',
    font: 'Arial',
    pos: [0.8, (- 0.75)],
    size: [0.18, 0.15],
    padding: null,
    anchor: 'center',
    ori: 0.0,
    units: psychoJS.window.units,
    color: [(- 1.0), (- 1.0), (- 1.0)],
    fillColor: [1.0, 1.0, 1.0],
    borderColor: null,
    colorSpace: 'rgb',
    borderWidth: 0.0,
    opacity: null,
    depth: -1,
    letterHeight: 0.05,
    bold: true,
    italic: false,
  });
  next_rv.clock = new util.Clock();
  
  // Initialize components for Routine "videoAssignment"
  videoAssignmentClock = new util.Clock();
  // Run 'Begin Experiment' code from progress_videoAssignment
  psychoJS._progressStep = 0;
  psychoJS._progressTotal = 21;
  psychoJS._progressBackground = new visual.Rect({win: psychoJS.window, name: 'progressBackground', width: 1.8, height: 0.025, pos: [0, 0.94], units: 'norm', fillColor: new util.Color('white'), lineColor: new util.Color('white'), opacity: 0.45, depth: -100});
  psychoJS._progressBar = new visual.Rect({win: psychoJS.window, name: 'progressBar', width: 0.01, height: 0.025, pos: [-0.895, 0.94], units: 'norm', fillColor: new util.Color('lightblue'), lineColor: new util.Color('lightblue'), depth: -101});
  psychoJS._progressBackground.setAutoDraw(true);
  psychoJS._progressBar.setAutoDraw(true);
  // Run 'Begin Experiment' code from code_10
  /* Syntax Error: Fix Python code */
  // Initialize components for Routine "video"
  videoClock = new util.Clock();
  movieClock = new util.Clock();
  movie = new visual.MovieStim({
    win: psychoJS.window,
    movie: null,
    name: 'movie',
    units: 'norm',
    pos: [0, 0],
    anchor: 'center',
    size: [1.95, 1.9],
    ori: 0.0,
    opacity: null,
    loop: false,
    noAudio: false,
    depth: -1
  })
  nextVideo = new visual.ButtonStim({
    win: psychoJS.window,
    name: 'nextVideo',
    text: 'Next >>',
    font: 'Arial',
    pos: [0.8, (- 0.75)],
    size: [0.18, 0.15],
    padding: null,
    anchor: 'center',
    ori: 0.0,
    units: psychoJS.window.units,
    color: [(- 1.0), (- 1.0), (- 1.0)],
    fillColor: [1.0, 1.0, 1.0],
    borderColor: null,
    colorSpace: 'rgb',
    borderWidth: 0.0,
    opacity: null,
    depth: -2,
    letterHeight: 0.05,
    bold: true,
    italic: false,
  });
  nextVideo.clock = new util.Clock();
  
  rq_text_2 = new visual.TextBox({
    win: psychoJS.window,
    name: 'rq_text_2',
    text: 'You will now answer a few questions related to what you have watched.\n\nPlease click on "Next>>" button to start.',
    placeholder: 'Type here...',
    font: 'Arial',
    pos: [0, (- 0.1)], 
    draggable: false,
    letterHeight: 0.08,
    lineSpacing: 1.0,
    size: [1.8, 0.5],  units: undefined, 
    ori: 0.0,
    color: "'#000000'", colorSpace: 'rgb',
    fillColor: undefined, borderColor: undefined,
    languageStyle: 'LTR',
    bold: false, italic: false,
    opacity: undefined,
    padding: 0.0,
    alignment: 'center',
    overflow: 'visible',
    editable: false,
    multiline: true,
    anchor: 'center',
    depth: -3.0 
  });
  
  // Initialize components for Routine "QuizA"
  QuizAClock = new util.Clock();
  // Run 'Begin Experiment' code from code_11
  boxE_A = new visual.Rect({win: psychoJS.window, name: 'boxE_A', width: 1.8, height: 0.18, pos: [0, -0.56], units: psychoJS.window.units, lineWidth: 1.0, lineColor: new util.Color('white'), fillColor: new util.Color('white'), depth: -13});
  choiceE_A = new visual.TextBox({
      win: psychoJS.window, name: 'choiceE_A', text: '', placeholder: 'Type here...',
      font: 'Arial', pos: [0, -0.56], draggable: false, letterHeight: 0.035,
      size: [1.7, 0.18], borderWidth: 2.0, color: new util.Color([-1, -1, -1]),
      colorSpace: 'rgb', bold: false, italic: false, lineSpacing: 1.0,
      padding: 0.0, alignment: 'left', anchor: 'center', overflow: 'visible',
      fillColor: undefined, borderColor: undefined, languageStyle: 'LTR',
      editable: false, multiline: true, opacity: undefined, units: psychoJS.window.units, depth: -14
  });
  nextQuizA = new visual.ButtonStim({
    win: psychoJS.window,
    name: 'nextQuizA',
    text: 'Next >>',
    font: 'Arial',
    pos: [0.8, (- 0.85)],
    size: [0.18, 0.15],
    padding: null,
    anchor: 'center',
    ori: 0.0,
    units: psychoJS.window.units,
    color: [(- 1.0), (- 1.0), (- 1.0)],
    fillColor: [1.0, 1.0, 1.0],
    borderColor: null,
    colorSpace: 'rgb',
    borderWidth: 0.0,
    opacity: null,
    depth: -3,
    letterHeight: 0.05,
    bold: true,
    italic: false,
  });
  nextQuizA.clock = new util.Clock();
  
  questionAText = new visual.TextBox({
    win: psychoJS.window,
    name: 'questionAText',
    text: '',
    placeholder: 'Type here...',
    font: 'Arial',
    pos: [0, 0.72], 
    draggable: false,
    letterHeight: 0.05,
    lineSpacing: 1.0,
    size: [1.8, 0.4],  units: undefined, 
    ori: 0.0,
    color: [(- 1.0), (- 1.0), (- 1.0)], colorSpace: 'rgb',
    fillColor: undefined, borderColor: undefined,
    languageStyle: 'LTR',
    bold: false, italic: false,
    opacity: undefined,
    padding: 0.0,
    alignment: 'center',
    overflow: 'visible',
    editable: false,
    multiline: true,
    anchor: 'center',
    depth: -4.0 
  });
  
  boxA = new visual.Rect ({
    win: psychoJS.window, name: 'boxA', 
    width: [1.8, 0.18][0], height: [1.8, 0.18][1],
    ori: 0.0, 
    pos: [0, 0.28], 
    draggable: false, 
    anchor: 'center', 
    lineWidth: 1.0, 
    lineColor: new util.Color('white'), 
    fillColor: new util.Color('white'), 
    colorSpace: 'rgb', 
    opacity: undefined, 
    depth: -5, 
    interpolate: true, 
  });
  
  choiceA = new visual.TextBox({
    win: psychoJS.window,
    name: 'choiceA',
    text: '',
    placeholder: 'Type here...',
    font: 'Arial',
    pos: [0, 0.28], 
    draggable: false,
    letterHeight: 0.035,
    lineSpacing: 1.0,
    size: [1.7, 0.18],  units: undefined, 
    ori: 0.0,
    color: [(- 1.0), (- 1.0), (- 1.0)], colorSpace: 'rgb',
    fillColor: undefined, borderColor: undefined,
    languageStyle: 'LTR',
    bold: false, italic: false,
    opacity: undefined,
    padding: 0.0,
    alignment: 'left',
    overflow: 'visible',
    editable: false,
    multiline: true,
    anchor: 'center',
    depth: -6.0 
  });
  
  boxB = new visual.Rect ({
    win: psychoJS.window, name: 'boxB', 
    width: [1.8, 0.18][0], height: [1.8, 0.18][1],
    ori: 0.0, 
    pos: [0, 0.07], 
    draggable: false, 
    anchor: 'center', 
    lineWidth: 1.0, 
    lineColor: new util.Color('white'), 
    fillColor: new util.Color('white'), 
    colorSpace: 'rgb', 
    opacity: undefined, 
    depth: -7, 
    interpolate: true, 
  });
  
  choiceB = new visual.TextBox({
    win: psychoJS.window,
    name: 'choiceB',
    text: '',
    placeholder: 'Type here...',
    font: 'Arial',
    pos: [0, 0.07], 
    draggable: false,
    letterHeight: 0.035,
    lineSpacing: 1.0,
    size: [1.7, 0.18],  units: undefined, 
    ori: 0.0,
    color: [(- 1.0), (- 1.0), (- 1.0)], colorSpace: 'rgb',
    fillColor: undefined, borderColor: undefined,
    languageStyle: 'LTR',
    bold: false, italic: false,
    opacity: undefined,
    padding: 0.0,
    alignment: 'left',
    overflow: 'visible',
    editable: false,
    multiline: true,
    anchor: 'center',
    depth: -8.0 
  });
  
  boxC = new visual.Rect ({
    win: psychoJS.window, name: 'boxC', 
    width: [1.8, 0.18][0], height: [1.8, 0.18][1],
    ori: 0.0, 
    pos: [0, (- 0.14)], 
    draggable: false, 
    anchor: 'center', 
    lineWidth: 1.0, 
    lineColor: new util.Color('white'), 
    fillColor: new util.Color('white'), 
    colorSpace: 'rgb', 
    opacity: undefined, 
    depth: -9, 
    interpolate: true, 
  });
  
  choiceC = new visual.TextBox({
    win: psychoJS.window,
    name: 'choiceC',
    text: '',
    placeholder: 'Type here...',
    font: 'Arial',
    pos: [0, (- 0.14)], 
    draggable: false,
    letterHeight: 0.035,
    lineSpacing: 1.0,
    size: [1.7, 0.18],  units: undefined, 
    ori: 0.0,
    color: [(- 1.0), (- 1.0), (- 1.0)], colorSpace: 'rgb',
    fillColor: undefined, borderColor: undefined,
    languageStyle: 'LTR',
    bold: false, italic: false,
    opacity: undefined,
    padding: 0.0,
    alignment: 'left',
    overflow: 'visible',
    editable: false,
    multiline: true,
    anchor: 'center',
    depth: -10.0 
  });
  
  boxD = new visual.Rect ({
    win: psychoJS.window, name: 'boxD', 
    width: [1.8, 0.18][0], height: [1.8, 0.18][1],
    ori: 0.0, 
    pos: [0, (- 0.35)], 
    draggable: false, 
    anchor: 'center', 
    lineWidth: 1.0, 
    lineColor: new util.Color('white'), 
    fillColor: new util.Color('white'), 
    colorSpace: 'rgb', 
    opacity: undefined, 
    depth: -11, 
    interpolate: true, 
  });
  
  choiceD = new visual.TextBox({
    win: psychoJS.window,
    name: 'choiceD',
    text: '',
    placeholder: 'Type here...',
    font: 'Arial',
    pos: [0, (- 0.35)], 
    draggable: false,
    letterHeight: 0.035,
    lineSpacing: 1.0,
    size: [1.7, 0.18],  units: undefined, 
    ori: 0.0,
    color: [(- 1.0), (- 1.0), (- 1.0)], colorSpace: 'rgb',
    fillColor: undefined, borderColor: undefined,
    languageStyle: 'LTR',
    bold: false, italic: false,
    opacity: undefined,
    padding: 0.0,
    alignment: 'left',
    overflow: 'visible',
    editable: false,
    multiline: true,
    anchor: 'center',
    depth: -12.0 
  });
  
  mouse_2 = new core.Mouse({
    win: psychoJS.window,
  });
  mouse_2.mouseClock = new util.Clock();
  // Initialize components for Routine "QuizB"
  QuizBClock = new util.Clock();
  // Run 'Begin Experiment' code from code_12
  boxE_B = new visual.Rect({win: psychoJS.window, name: 'boxE_B', width: 1.8, height: 0.18, pos: [0, -0.56], units: psychoJS.window.units, lineWidth: 1.0, lineColor: new util.Color('white'), fillColor: new util.Color('white'), depth: -13});
  choiceE_B = new visual.TextBox({
      win: psychoJS.window, name: 'choiceE_B', text: '', placeholder: 'Type here...',
      font: 'Arial', pos: [0, -0.56], draggable: false, letterHeight: 0.035,
      size: [1.7, 0.18], borderWidth: 2.0, color: new util.Color([-1, -1, -1]),
      colorSpace: 'rgb', bold: false, italic: false, lineSpacing: 1.0,
      padding: 0.0, alignment: 'left', anchor: 'center', overflow: 'visible',
      fillColor: undefined, borderColor: undefined, languageStyle: 'LTR',
      editable: false, multiline: true, opacity: undefined, units: psychoJS.window.units, depth: -14
  });
  nextQuizB = new visual.ButtonStim({
    win: psychoJS.window,
    name: 'nextQuizB',
    text: 'Next >>',
    font: 'Arial',
    pos: [0.8, (- 0.85)],
    size: [0.18, 0.15],
    padding: null,
    anchor: 'center',
    ori: 0.0,
    units: psychoJS.window.units,
    color: [(- 1.0), (- 1.0), (- 1.0)],
    fillColor: [1.0, 1.0, 1.0],
    borderColor: null,
    colorSpace: 'rgb',
    borderWidth: 0.0,
    opacity: null,
    depth: -3,
    letterHeight: 0.05,
    bold: true,
    italic: false,
  });
  nextQuizB.clock = new util.Clock();
  
  questionBText = new visual.TextBox({
    win: psychoJS.window,
    name: 'questionBText',
    text: '',
    placeholder: 'Type here...',
    font: 'Arial',
    pos: [0, 0.72], 
    draggable: false,
    letterHeight: 0.05,
    lineSpacing: 1.0,
    size: [1.8, 0.4],  units: undefined, 
    ori: 0.0,
    color: [(- 1.0), (- 1.0), (- 1.0)], colorSpace: 'rgb',
    fillColor: undefined, borderColor: undefined,
    languageStyle: 'LTR',
    bold: false, italic: false,
    opacity: undefined,
    padding: 0.0,
    alignment: 'center',
    overflow: 'visible',
    editable: false,
    multiline: true,
    anchor: 'center',
    depth: -4.0 
  });
  
  boxA_2 = new visual.Rect ({
    win: psychoJS.window, name: 'boxA_2', 
    width: [1.8, 0.18][0], height: [1.8, 0.18][1],
    ori: 0.0, 
    pos: [0, 0.28], 
    draggable: false, 
    anchor: 'center', 
    lineWidth: 1.0, 
    lineColor: new util.Color('white'), 
    fillColor: new util.Color('white'), 
    colorSpace: 'rgb', 
    opacity: undefined, 
    depth: -5, 
    interpolate: true, 
  });
  
  choiceA_2 = new visual.TextBox({
    win: psychoJS.window,
    name: 'choiceA_2',
    text: '',
    placeholder: 'Type here...',
    font: 'Arial',
    pos: [0, 0.28], 
    draggable: false,
    letterHeight: 0.035,
    lineSpacing: 1.0,
    size: [1.7, 0.18],  units: undefined, 
    ori: 0.0,
    color: [(- 1.0), (- 1.0), (- 1.0)], colorSpace: 'rgb',
    fillColor: undefined, borderColor: undefined,
    languageStyle: 'LTR',
    bold: false, italic: false,
    opacity: undefined,
    padding: 0.0,
    alignment: 'left',
    overflow: 'visible',
    editable: false,
    multiline: true,
    anchor: 'center',
    depth: -6.0 
  });
  
  boxB_2 = new visual.Rect ({
    win: psychoJS.window, name: 'boxB_2', 
    width: [1.8, 0.18][0], height: [1.8, 0.18][1],
    ori: 0.0, 
    pos: [0, 0.07], 
    draggable: false, 
    anchor: 'center', 
    lineWidth: 1.0, 
    lineColor: new util.Color('white'), 
    fillColor: new util.Color('white'), 
    colorSpace: 'rgb', 
    opacity: undefined, 
    depth: -7, 
    interpolate: true, 
  });
  
  choiceB_2 = new visual.TextBox({
    win: psychoJS.window,
    name: 'choiceB_2',
    text: '',
    placeholder: 'Type here...',
    font: 'Arial',
    pos: [0, 0.07], 
    draggable: false,
    letterHeight: 0.035,
    lineSpacing: 1.0,
    size: [1.7, 0.18],  units: undefined, 
    ori: 0.0,
    color: [(- 1.0), (- 1.0), (- 1.0)], colorSpace: 'rgb',
    fillColor: undefined, borderColor: undefined,
    languageStyle: 'LTR',
    bold: false, italic: false,
    opacity: undefined,
    padding: 0.0,
    alignment: 'left',
    overflow: 'visible',
    editable: false,
    multiline: true,
    anchor: 'center',
    depth: -8.0 
  });
  
  boxC_2 = new visual.Rect ({
    win: psychoJS.window, name: 'boxC_2', 
    width: [1.8, 0.18][0], height: [1.8, 0.18][1],
    ori: 0.0, 
    pos: [0, (- 0.14)], 
    draggable: false, 
    anchor: 'center', 
    lineWidth: 1.0, 
    lineColor: new util.Color('white'), 
    fillColor: new util.Color('white'), 
    colorSpace: 'rgb', 
    opacity: undefined, 
    depth: -9, 
    interpolate: true, 
  });
  
  choiceC_2 = new visual.TextBox({
    win: psychoJS.window,
    name: 'choiceC_2',
    text: '',
    placeholder: 'Type here...',
    font: 'Arial',
    pos: [0, (- 0.14)], 
    draggable: false,
    letterHeight: 0.035,
    lineSpacing: 1.0,
    size: [1.7, 0.18],  units: undefined, 
    ori: 0.0,
    color: [(- 1.0), (- 1.0), (- 1.0)], colorSpace: 'rgb',
    fillColor: undefined, borderColor: undefined,
    languageStyle: 'LTR',
    bold: false, italic: false,
    opacity: undefined,
    padding: 0.0,
    alignment: 'left',
    overflow: 'visible',
    editable: false,
    multiline: true,
    anchor: 'center',
    depth: -10.0 
  });
  
  boxD_2 = new visual.Rect ({
    win: psychoJS.window, name: 'boxD_2', 
    width: [1.8, 0.18][0], height: [1.8, 0.18][1],
    ori: 0.0, 
    pos: [0, (- 0.35)], 
    draggable: false, 
    anchor: 'center', 
    lineWidth: 1.0, 
    lineColor: new util.Color('white'), 
    fillColor: new util.Color('white'), 
    colorSpace: 'rgb', 
    opacity: undefined, 
    depth: -11, 
    interpolate: true, 
  });
  
  choiceD_2 = new visual.TextBox({
    win: psychoJS.window,
    name: 'choiceD_2',
    text: '',
    placeholder: 'Type here...',
    font: 'Arial',
    pos: [0, (- 0.35)], 
    draggable: false,
    letterHeight: 0.035,
    lineSpacing: 1.0,
    size: [1.7, 0.18],  units: undefined, 
    ori: 0.0,
    color: [(- 1.0), (- 1.0), (- 1.0)], colorSpace: 'rgb',
    fillColor: undefined, borderColor: undefined,
    languageStyle: 'LTR',
    bold: false, italic: false,
    opacity: undefined,
    padding: 0.0,
    alignment: 'left',
    overflow: 'visible',
    editable: false,
    multiline: true,
    anchor: 'center',
    depth: -12.0 
  });
  
  mouse_3 = new core.Mouse({
    win: psychoJS.window,
  });
  mouse_3.mouseClock = new util.Clock();
  // Initialize components for Routine "QuizC"
  QuizCClock = new util.Clock();
  // Run 'Begin Experiment' code from code_13
  boxE_C = new visual.Rect({win: psychoJS.window, name: 'boxE_C', width: 1.8, height: 0.18, pos: [0, -0.56], units: psychoJS.window.units, lineWidth: 1.0, lineColor: new util.Color('white'), fillColor: new util.Color('white'), depth: -13});
  choiceE_C = new visual.TextBox({
      win: psychoJS.window, name: 'choiceE_C', text: '', placeholder: 'Type here...',
      font: 'Arial', pos: [0, -0.56], draggable: false, letterHeight: 0.035,
      size: [1.7, 0.18], borderWidth: 2.0, color: new util.Color([-1, -1, -1]),
      colorSpace: 'rgb', bold: false, italic: false, lineSpacing: 1.0,
      padding: 0.0, alignment: 'left', anchor: 'center', overflow: 'visible',
      fillColor: undefined, borderColor: undefined, languageStyle: 'LTR',
      editable: false, multiline: true, opacity: undefined, units: psychoJS.window.units, depth: -14
  });
  nextQuizC = new visual.ButtonStim({
    win: psychoJS.window,
    name: 'nextQuizC',
    text: 'Next >>',
    font: 'Arial',
    pos: [0.8, (- 0.85)],
    size: [0.18, 0.15],
    padding: null,
    anchor: 'center',
    ori: 0.0,
    units: psychoJS.window.units,
    color: [(- 1.0), (- 1.0), (- 1.0)],
    fillColor: [1.0, 1.0, 1.0],
    borderColor: null,
    colorSpace: 'rgb',
    borderWidth: 0.0,
    opacity: null,
    depth: -3,
    letterHeight: 0.05,
    bold: true,
    italic: false,
  });
  nextQuizC.clock = new util.Clock();
  
  questionCText = new visual.TextBox({
    win: psychoJS.window,
    name: 'questionCText',
    text: '',
    placeholder: 'Type here...',
    font: 'Arial',
    pos: [0, 0.72], 
    draggable: false,
    letterHeight: 0.05,
    lineSpacing: 1.0,
    size: [1.8, 0.4],  units: undefined, 
    ori: 0.0,
    color: [(- 1.0), (- 1.0), (- 1.0)], colorSpace: 'rgb',
    fillColor: undefined, borderColor: undefined,
    languageStyle: 'LTR',
    bold: false, italic: false,
    opacity: undefined,
    padding: 0.0,
    alignment: 'center',
    overflow: 'visible',
    editable: false,
    multiline: true,
    anchor: 'center',
    depth: -4.0 
  });
  
  boxA_3 = new visual.Rect ({
    win: psychoJS.window, name: 'boxA_3', 
    width: [1.8, 0.18][0], height: [1.8, 0.18][1],
    ori: 0.0, 
    pos: [0, 0.28], 
    draggable: false, 
    anchor: 'center', 
    lineWidth: 1.0, 
    lineColor: new util.Color('white'), 
    fillColor: new util.Color('white'), 
    colorSpace: 'rgb', 
    opacity: undefined, 
    depth: -5, 
    interpolate: true, 
  });
  
  choiceA_3 = new visual.TextBox({
    win: psychoJS.window,
    name: 'choiceA_3',
    text: '',
    placeholder: 'Type here...',
    font: 'Arial',
    pos: [0, 0.28], 
    draggable: false,
    letterHeight: 0.035,
    lineSpacing: 1.0,
    size: [1.7, 0.18],  units: undefined, 
    ori: 0.0,
    color: [(- 1.0), (- 1.0), (- 1.0)], colorSpace: 'rgb',
    fillColor: undefined, borderColor: undefined,
    languageStyle: 'LTR',
    bold: false, italic: false,
    opacity: undefined,
    padding: 0.0,
    alignment: 'left',
    overflow: 'visible',
    editable: false,
    multiline: true,
    anchor: 'center',
    depth: -6.0 
  });
  
  boxB_3 = new visual.Rect ({
    win: psychoJS.window, name: 'boxB_3', 
    width: [1.8, 0.18][0], height: [1.8, 0.18][1],
    ori: 0.0, 
    pos: [0, 0.07], 
    draggable: false, 
    anchor: 'center', 
    lineWidth: 1.0, 
    lineColor: new util.Color('white'), 
    fillColor: new util.Color('white'), 
    colorSpace: 'rgb', 
    opacity: undefined, 
    depth: -7, 
    interpolate: true, 
  });
  
  choiceB_3 = new visual.TextBox({
    win: psychoJS.window,
    name: 'choiceB_3',
    text: '',
    placeholder: 'Type here...',
    font: 'Arial',
    pos: [0, 0.07], 
    draggable: false,
    letterHeight: 0.035,
    lineSpacing: 1.0,
    size: [1.7, 0.18],  units: undefined, 
    ori: 0.0,
    color: [(- 1.0), (- 1.0), (- 1.0)], colorSpace: 'rgb',
    fillColor: undefined, borderColor: undefined,
    languageStyle: 'LTR',
    bold: false, italic: false,
    opacity: undefined,
    padding: 0.0,
    alignment: 'left',
    overflow: 'visible',
    editable: false,
    multiline: true,
    anchor: 'center',
    depth: -8.0 
  });
  
  boxC_3 = new visual.Rect ({
    win: psychoJS.window, name: 'boxC_3', 
    width: [1.8, 0.18][0], height: [1.8, 0.18][1],
    ori: 0.0, 
    pos: [0, (- 0.14)], 
    draggable: false, 
    anchor: 'center', 
    lineWidth: 1.0, 
    lineColor: new util.Color('white'), 
    fillColor: new util.Color('white'), 
    colorSpace: 'rgb', 
    opacity: undefined, 
    depth: -9, 
    interpolate: true, 
  });
  
  choiceC_3 = new visual.TextBox({
    win: psychoJS.window,
    name: 'choiceC_3',
    text: '',
    placeholder: 'Type here...',
    font: 'Arial',
    pos: [0, (- 0.14)], 
    draggable: false,
    letterHeight: 0.035,
    lineSpacing: 1.0,
    size: [1.7, 0.18],  units: undefined, 
    ori: 0.0,
    color: [(- 1.0), (- 1.0), (- 1.0)], colorSpace: 'rgb',
    fillColor: undefined, borderColor: undefined,
    languageStyle: 'LTR',
    bold: false, italic: false,
    opacity: undefined,
    padding: 0.0,
    alignment: 'left',
    overflow: 'visible',
    editable: false,
    multiline: true,
    anchor: 'center',
    depth: -10.0 
  });
  
  boxD_3 = new visual.Rect ({
    win: psychoJS.window, name: 'boxD_3', 
    width: [1.8, 0.18][0], height: [1.8, 0.18][1],
    ori: 0.0, 
    pos: [0, (- 0.35)], 
    draggable: false, 
    anchor: 'center', 
    lineWidth: 1.0, 
    lineColor: new util.Color('white'), 
    fillColor: new util.Color('white'), 
    colorSpace: 'rgb', 
    opacity: undefined, 
    depth: -11, 
    interpolate: true, 
  });
  
  choiceD_3 = new visual.TextBox({
    win: psychoJS.window,
    name: 'choiceD_3',
    text: '',
    placeholder: 'Type here...',
    font: 'Arial',
    pos: [0, (- 0.35)], 
    draggable: false,
    letterHeight: 0.035,
    lineSpacing: 1.0,
    size: [1.7, 0.18],  units: undefined, 
    ori: 0.0,
    color: [(- 1.0), (- 1.0), (- 1.0)], colorSpace: 'rgb',
    fillColor: undefined, borderColor: undefined,
    languageStyle: 'LTR',
    bold: false, italic: false,
    opacity: undefined,
    padding: 0.0,
    alignment: 'left',
    overflow: 'visible',
    editable: false,
    multiline: true,
    anchor: 'center',
    depth: -12.0 
  });
  
  mouse_4 = new core.Mouse({
    win: psychoJS.window,
  });
  mouse_4.mouseClock = new util.Clock();
  // Initialize components for Routine "instructionLikert"
  instructionLikertClock = new util.Clock();
  lr_text = new visual.TextBox({
    win: psychoJS.window,
    name: 'lr_text',
    text: 'You will now answer a few questions about your experience.\n\nPlease click on "Next>>" button to start.',
    placeholder: 'Type here...',
    font: 'Arial',
    pos: [0, (- 0.1)], 
    draggable: false,
    letterHeight: 0.08,
    lineSpacing: 1.0,
    size: [1.8, 0.5],  units: undefined, 
    ori: 0.0,
    color: "'#000000'", colorSpace: 'rgb',
    fillColor: undefined, borderColor: undefined,
    languageStyle: 'LTR',
    bold: false, italic: false,
    opacity: undefined,
    padding: 0.0,
    alignment: 'center',
    overflow: 'visible',
    editable: false,
    multiline: true,
    anchor: 'center',
    depth: 0.0 
  });
  
  next_lr = new visual.ButtonStim({
    win: psychoJS.window,
    name: 'next_lr',
    text: 'Next >>',
    font: 'Arial',
    pos: [0.8, (- 0.75)],
    size: [0.18, 0.15],
    padding: null,
    anchor: 'center',
    ori: 0.0,
    units: psychoJS.window.units,
    color: [(- 1.0), (- 1.0), (- 1.0)],
    fillColor: [1.0, 1.0, 1.0],
    borderColor: null,
    colorSpace: 'rgb',
    borderWidth: 0.0,
    opacity: null,
    depth: -1,
    letterHeight: 0.05,
    bold: true,
    italic: false,
  });
  next_lr.clock = new util.Clock();
  
  // Initialize components for Routine "likert"
  likertClock = new util.Clock();
  likertText = new visual.TextStim({
    win: psychoJS.window,
    name: 'likertText',
    text: '',
    font: 'Arial',
    units: undefined, 
    pos: [0, 0.34], draggable: false, height: 0.1,  wrapWidth: 1.5, ori: 0.0,
    languageStyle: 'LTR',
    color: new util.Color("'#000000'"),  opacity: undefined,
    depth: -1.0 
  });
  
  likert_slider = new visual.Slider({
    win: psychoJS.window, name: 'likert_slider',
    startValue: 4,
    size: [1.7, 0.1], pos: [0, 0.08], ori: 0.0, units: psychoJS.window.units,
    labels: ["Strongly  disagree", "Disagree", "Somewhat  disagree", "Neither  agree nor disagree", "Somewhat  agree", "Agree", "Strongly  agree"], fontSize: 0.084, ticks: [1, 2, 3, 4, 5, 6, 7],
    granularity: 1.0, style: ["RATING"],
    color: new util.Color("'#000000'"), markerColor: new util.Color([0.6549, 0.6549, 0.6549]), lineColor: new util.Color('White'), 
    opacity: undefined, fontFamily: 'Arial', bold: true, italic: false, depth: -2, 
    flip: false,
  });
  
  nextButton = new visual.ButtonStim({
    win: psychoJS.window,
    name: 'nextButton',
    text: 'Next >>',
    font: 'Arial',
    pos: [0.8, (- 0.75)],
    size: [0.18, 0.15],
    padding: null,
    anchor: 'center',
    ori: 0.0,
    units: psychoJS.window.units,
    color: [(- 1.0), (- 1.0), (- 1.0)],
    fillColor: [1.0, 1.0, 1.0],
    borderColor: null,
    colorSpace: 'rgb',
    borderWidth: 0.0,
    opacity: null,
    depth: -3,
    letterHeight: 0.05,
    bold: true,
    italic: false,
  });
  nextButton.clock = new util.Clock();
  
  // Run 'Begin Experiment' code from code_7
  /* Syntax Error: Fix Python code */
  instruction_slider = new visual.TextBox({
    win: psychoJS.window,
    name: 'instruction_slider',
    text: 'Click on the indicator first.',
    placeholder: 'Type here...',
    font: 'Arial',
    pos: [0, (- 0.55)], 
    draggable: false,
    letterHeight: 0.05,
    lineSpacing: 1.0,
    size: [1.2, 0.5],  units: undefined, 
    ori: 0.0,
    color: [(- 1.0), (- 1.0), (- 1.0)], colorSpace: 'rgb',
    fillColor: undefined, borderColor: undefined,
    languageStyle: 'LTR',
    bold: true, italic: false,
    opacity: undefined,
    padding: 0.0,
    alignment: 'center',
    overflow: 'visible',
    editable: false,
    multiline: true,
    anchor: 'center',
    depth: -5.0 
  });
  
  // Initialize components for Routine "demographicQuiz"
  demographicQuizClock = new util.Clock();
  nextDemo = new visual.ButtonStim({
    win: psychoJS.window,
    name: 'nextDemo',
    text: 'Next >>',
    font: 'Arial',
    pos: [0.8, (- 0.75)],
    size: [0.18, 0.15],
    padding: null,
    anchor: 'center',
    ori: 0.0,
    units: psychoJS.window.units,
    color: [(- 1.0), (- 1.0), (- 1.0)],
    fillColor: [1.0, 1.0, 1.0],
    borderColor: null,
    colorSpace: 'rgb',
    borderWidth: 0.0,
    opacity: null,
    depth: -4,
    letterHeight: 0.05,
    bold: true,
    italic: false,
  });
  nextDemo.clock = new util.Clock();
  
  questionDemo = new visual.TextBox({
    win: psychoJS.window,
    name: 'questionDemo',
    text: '',
    placeholder: 'Type here...',
    font: 'Arial',
    pos: [0, 0.35], 
    draggable: false,
    letterHeight: 0.05,
    lineSpacing: 1.0,
    size: [1.5, 0.5],  units: undefined, 
    ori: 0.0,
    color: [(- 1.0), (- 1.0), (- 1.0)], colorSpace: 'rgb',
    fillColor: undefined, borderColor: undefined,
    languageStyle: 'LTR',
    bold: false, italic: false,
    opacity: undefined,
    padding: 0.0,
    alignment: 'center',
    overflow: 'visible',
    editable: false,
    multiline: true,
    anchor: 'center',
    depth: -5.0 
  });
  
  box1 = new visual.Rect ({
    win: psychoJS.window, name: 'box1', 
    width: [1, 0.12][0], height: [1, 0.12][1],
    ori: 0.0, 
    pos: [0, 0.1], 
    draggable: false, 
    anchor: 'center', 
    lineWidth: 1.0, 
    lineColor: new util.Color('white'), 
    fillColor: new util.Color('white'), 
    colorSpace: 'rgb', 
    opacity: undefined, 
    depth: -6, 
    interpolate: true, 
  });
  
  choiceA_demo = new visual.TextBox({
    win: psychoJS.window,
    name: 'choiceA_demo',
    text: '',
    placeholder: 'Type here...',
    font: 'Arial',
    pos: [0, 0.1], 
    draggable: false,
    letterHeight: 0.05,
    lineSpacing: 1.0,
    size: [1.5, 0.5],  units: undefined, 
    ori: 0.0,
    color: [(- 1.0), (- 1.0), (- 1.0)], colorSpace: 'rgb',
    fillColor: undefined, borderColor: undefined,
    languageStyle: 'LTR',
    bold: false, italic: false,
    opacity: undefined,
    padding: 0.0,
    alignment: 'center',
    overflow: 'visible',
    editable: false,
    multiline: true,
    anchor: 'center',
    depth: -7.0 
  });
  
  box2 = new visual.Rect ({
    win: psychoJS.window, name: 'box2', 
    width: [1, 0.12][0], height: [1, 0.12][1],
    ori: 0.0, 
    pos: [0, (- 0.05)], 
    draggable: false, 
    anchor: 'center', 
    lineWidth: 1.0, 
    lineColor: new util.Color('white'), 
    fillColor: new util.Color('white'), 
    colorSpace: 'rgb', 
    opacity: undefined, 
    depth: -8, 
    interpolate: true, 
  });
  
  choiceB_demo = new visual.TextBox({
    win: psychoJS.window,
    name: 'choiceB_demo',
    text: '',
    placeholder: 'Type here...',
    font: 'Arial',
    pos: [0, (- 0.05)], 
    draggable: false,
    letterHeight: 0.05,
    lineSpacing: 1.0,
    size: [1.5, 0.5],  units: undefined, 
    ori: 0.0,
    color: [(- 1.0), (- 1.0), (- 1.0)], colorSpace: 'rgb',
    fillColor: undefined, borderColor: undefined,
    languageStyle: 'LTR',
    bold: false, italic: false,
    opacity: undefined,
    padding: 0.0,
    alignment: 'center',
    overflow: 'visible',
    editable: false,
    multiline: true,
    anchor: 'center',
    depth: -9.0 
  });
  
  box3 = new visual.Rect ({
    win: psychoJS.window, name: 'box3', 
    width: [1, 0.12][0], height: [1, 0.12][1],
    ori: 0.0, 
    pos: [0, (- 0.2)], 
    draggable: false, 
    anchor: 'center', 
    lineWidth: 1.0, 
    lineColor: new util.Color('white'), 
    fillColor: new util.Color('white'), 
    colorSpace: 'rgb', 
    opacity: undefined, 
    depth: -10, 
    interpolate: true, 
  });
  
  choiceC_demo = new visual.TextBox({
    win: psychoJS.window,
    name: 'choiceC_demo',
    text: '',
    placeholder: 'Type here...',
    font: 'Arial',
    pos: [0, (- 0.2)], 
    draggable: false,
    letterHeight: 0.05,
    lineSpacing: 1.0,
    size: [1.5, 0.5],  units: undefined, 
    ori: 0.0,
    color: [(- 1.0), (- 1.0), (- 1.0)], colorSpace: 'rgb',
    fillColor: undefined, borderColor: undefined,
    languageStyle: 'LTR',
    bold: false, italic: false,
    opacity: undefined,
    padding: 0.0,
    alignment: 'center',
    overflow: 'visible',
    editable: false,
    multiline: true,
    anchor: 'center',
    depth: -11.0 
  });
  
  box4 = new visual.Rect ({
    win: psychoJS.window, name: 'box4', 
    width: [1, 0.12][0], height: [1, 0.12][1],
    ori: 0.0, 
    pos: [0, (- 0.35)], 
    draggable: false, 
    anchor: 'center', 
    lineWidth: 1.0, 
    lineColor: new util.Color('white'), 
    fillColor: new util.Color('white'), 
    colorSpace: 'rgb', 
    opacity: undefined, 
    depth: -12, 
    interpolate: true, 
  });
  
  choiceD_demo = new visual.TextBox({
    win: psychoJS.window,
    name: 'choiceD_demo',
    text: '',
    placeholder: 'Type here...',
    font: 'Arial',
    pos: [0, (- 0.35)], 
    draggable: false,
    letterHeight: 0.05,
    lineSpacing: 1.0,
    size: [1.5, 0.5],  units: undefined, 
    ori: 0.0,
    color: [(- 1.0), (- 1.0), (- 1.0)], colorSpace: 'rgb',
    fillColor: undefined, borderColor: undefined,
    languageStyle: 'LTR',
    bold: false, italic: false,
    opacity: undefined,
    padding: 0.0,
    alignment: 'center',
    overflow: 'visible',
    editable: false,
    multiline: true,
    anchor: 'center',
    depth: -13.0 
  });
  
  mouse_5 = new core.Mouse({
    win: psychoJS.window,
  });
  mouse_5.mouseClock = new util.Clock();
  // Initialize components for Routine "end"
  endClock = new util.Clock();
  ending_text = new visual.TextBox({
    win: psychoJS.window,
    name: 'ending_text',
    text: 'Thank you for participating in this study!\n\nYour responses have been recorded successfully.',
    placeholder: 'Type here...',
    font: 'Arial',
    pos: [0, 0], 
    draggable: false,
    letterHeight: 0.1,
    lineSpacing: 1.0,
    size: [1.8, 0.5],  units: undefined, 
    ori: 0.0,
    color: "'#000000'", colorSpace: 'rgb',
    fillColor: undefined, borderColor: undefined,
    languageStyle: 'LTR',
    bold: false, italic: false,
    opacity: undefined,
    padding: 0.0,
    alignment: 'center',
    overflow: 'visible',
    editable: false,
    multiline: true,
    anchor: 'center',
    depth: -1.0 
  });
  
  // Create some handy timers
  globalClock = new util.Clock();  // to track the time since experiment started
  routineTimer = new util.CountdownTimer();  // to track time remaining of each (non-slip) routine
  
  return Scheduler.Event.NEXT;
}


var t;
var frameN;
var continueRoutine;
var routineForceEnded;
var instructionsMaxDurationReached;
var _instruct_resp_allKeys;
var instructionsMaxDuration;
var instructionsComponents;
function instructionsRoutineBegin(snapshot) {
  return async function () {
    TrialHandler.fromSnapshot(snapshot); // ensure that .thisN vals are up to date
    
    //--- Prepare to start Routine 'instructions' ---
    t = 0;
    frameN = -1;
    continueRoutine = true; // until we're told otherwise
    // keep track of whether this Routine was forcibly ended
    routineForceEnded = false;
    instructionsClock.reset();
    routineTimer.reset();
    instructionsMaxDurationReached = false;
    // update component parameters for each repeat
    // Run 'Begin Routine' code from progress_instructions
    psychoJS._progressStep = Math.min(psychoJS._progressStep + 1, psychoJS._progressTotal);
    const progressWidth = 1.8 * psychoJS._progressStep / psychoJS._progressTotal;
    psychoJS._progressBar.setSize([progressWidth, 0.025]);
    psychoJS._progressBar.setPos([-0.9 + progressWidth / 2, 0.94]);
    instruct_resp.keys = undefined;
    instruct_resp.rt = undefined;
    _instruct_resp_allKeys = [];
    // reset nextButton_instructions to account for continued clicks & clear times on/off
    nextButton_instructions.reset()
    psychoJS.experiment.addData('instructions.started', globalClock.getTime());
    instructionsMaxDuration = null
    // keep track of which components have finished
    instructionsComponents = [];
    instructionsComponents.push(instruction_header);
    instructionsComponents.push(instruction_text);
    instructionsComponents.push(instruct_resp);
    instructionsComponents.push(nextButton_instructions);
    
    for (const thisComponent of instructionsComponents)
      if ('status' in thisComponent)
        thisComponent.status = PsychoJS.Status.NOT_STARTED;
    return Scheduler.Event.NEXT;
  }
}


function instructionsRoutineEachFrame() {
  return async function () {
    //--- Loop for each frame of Routine 'instructions' ---
    // get current time
    t = instructionsClock.getTime();
    frameN = frameN + 1;// number of completed frames (so 0 is the first frame)
    // update/draw components on each frame
    
    // *instruction_header* updates
    if (t >= 0.0 && instruction_header.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      instruction_header.tStart = t;  // (not accounting for frame time here)
      instruction_header.frameNStart = frameN;  // exact frame index
      
      instruction_header.setAutoDraw(true);
    }
    
    
    // if instruction_header is active this frame...
    if (instruction_header.status === PsychoJS.Status.STARTED) {
    }
    
    
    // *instruction_text* updates
    if (t >= 0.0 && instruction_text.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      instruction_text.tStart = t;  // (not accounting for frame time here)
      instruction_text.frameNStart = frameN;  // exact frame index
      
      instruction_text.setAutoDraw(true);
    }
    
    
    // if instruction_text is active this frame...
    if (instruction_text.status === PsychoJS.Status.STARTED) {
    }
    
    
    // *instruct_resp* updates
    if (t >= 0.0 && instruct_resp.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      instruct_resp.tStart = t;  // (not accounting for frame time here)
      instruct_resp.frameNStart = frameN;  // exact frame index
      
      // keyboard checking is just starting
      instruct_resp.clock.reset();
      instruct_resp.start();
      instruct_resp.clearEvents();
    }
    
    // if instruct_resp is active this frame...
    if (instruct_resp.status === PsychoJS.Status.STARTED) {
      let theseKeys = instruct_resp.getKeys({keyList: 'space', waitRelease: false});
      _instruct_resp_allKeys = _instruct_resp_allKeys.concat(theseKeys);
      if (_instruct_resp_allKeys.length > 0) {
        instruct_resp.keys = _instruct_resp_allKeys[_instruct_resp_allKeys.length - 1].name;  // just the last key pressed
        instruct_resp.rt = _instruct_resp_allKeys[_instruct_resp_allKeys.length - 1].rt;
        instruct_resp.duration = _instruct_resp_allKeys[_instruct_resp_allKeys.length - 1].duration;
        // a response ends the routine
        continueRoutine = false;
      }
    }
    
    
    // *nextButton_instructions* updates
    if (t >= 0 && nextButton_instructions.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      nextButton_instructions.tStart = t;  // (not accounting for frame time here)
      nextButton_instructions.frameNStart = frameN;  // exact frame index
      
      nextButton_instructions.setAutoDraw(true);
    }
    
    
    // if nextButton_instructions is active this frame...
    if (nextButton_instructions.status === PsychoJS.Status.STARTED) {
    }
    
    if (nextButton_instructions.status === PsychoJS.Status.STARTED) {
      // check whether nextButton_instructions has been pressed
      if (nextButton_instructions.isClicked) {
        if (!nextButton_instructions.wasClicked) {
          // store time of first click
          nextButton_instructions.timesOn.push(nextButton_instructions.clock.getTime());
          // store time clicked until
          nextButton_instructions.timesOff.push(nextButton_instructions.clock.getTime());
        } else {
          // update time clicked until;
          nextButton_instructions.timesOff[nextButton_instructions.timesOff.length - 1] = nextButton_instructions.clock.getTime();
        }
        if (!nextButton_instructions.wasClicked) {
          // end routine when nextButton_instructions is clicked
          continueRoutine = false;
          
        }
        // if nextButton_instructions is still clicked next frame, it is not a new click
        nextButton_instructions.wasClicked = true;
      } else {
        // if nextButton_instructions is clicked next frame, it is a new click
        nextButton_instructions.wasClicked = false;
      }
    } else {
      // keep clock at 0 if nextButton_instructions hasn't started / has finished
      nextButton_instructions.clock.reset();
      // if nextButton_instructions is clicked next frame, it is a new click
      nextButton_instructions.wasClicked = false;
    }
    // Run 'Each Frame' code from code
    /* Syntax Error: Fix Python code */
    // check if the Routine should terminate
    if (!continueRoutine) {  // a component has requested a forced-end of Routine
      routineForceEnded = true;
      return Scheduler.Event.NEXT;
    }
    
    continueRoutine = false;  // reverts to True if at least one component still running
    for (const thisComponent of instructionsComponents)
      if ('status' in thisComponent && thisComponent.status !== PsychoJS.Status.FINISHED) {
        continueRoutine = true;
        break;
      }
    
    // refresh the screen if continuing
    if (continueRoutine) {
      return Scheduler.Event.FLIP_REPEAT;
    } else {
      return Scheduler.Event.NEXT;
    }
  };
}


function instructionsRoutineEnd(snapshot) {
  return async function () {
    //--- Ending Routine 'instructions' ---
    for (const thisComponent of instructionsComponents) {
      if (typeof thisComponent.setAutoDraw === 'function') {
        thisComponent.setAutoDraw(false);
      }
    }
    psychoJS.experiment.addData('instructions.stopped', globalClock.getTime());
    // update the trial handler
    if (currentLoop instanceof MultiStairHandler) {
      currentLoop.addResponse(instruct_resp.corr, level);
    }
    psychoJS.experiment.addData('instruct_resp.keys', instruct_resp.keys);
    if (typeof instruct_resp.keys !== 'undefined') {  // we had a response
        psychoJS.experiment.addData('instruct_resp.rt', instruct_resp.rt);
        psychoJS.experiment.addData('instruct_resp.duration', instruct_resp.duration);
        routineTimer.reset();
        }
    
    instruct_resp.stop();
    psychoJS.experiment.addData('nextButton_instructions.numClicks', nextButton_instructions.numClicks);
    psychoJS.experiment.addData('nextButton_instructions.timesOn', nextButton_instructions.timesOn);
    psychoJS.experiment.addData('nextButton_instructions.timesOff', nextButton_instructions.timesOff);
    // the Routine "instructions" was not non-slip safe, so reset the non-slip timer
    routineTimer.reset();
    
    // Routines running outside a loop should always advance the datafile row
    if (currentLoop === psychoJS.experiment) {
      psychoJS.experiment.nextEntry(snapshot);
    }
    return Scheduler.Event.NEXT;
  }
}


var sampleVideoMaxDurationReached;
var sampleVideoMaxDuration;
var sampleVideoComponents;
function sampleVideoRoutineBegin(snapshot) {
  return async function () {
    TrialHandler.fromSnapshot(snapshot); // ensure that .thisN vals are up to date
    
    //--- Prepare to start Routine 'sampleVideo' ---
    t = 0;
    frameN = -1;
    continueRoutine = true; // until we're told otherwise
    // keep track of whether this Routine was forcibly ended
    routineForceEnded = false;
    sampleVideoClock.reset();
    routineTimer.reset();
    sampleVideoMaxDurationReached = false;
    // update component parameters for each repeat
    // reset nextbuttonSample to account for continued clicks & clear times on/off
    nextbuttonSample.reset()
    // Run 'Begin Routine' code from progress_samplevideo
    psychoJS._progressStep = Math.min(psychoJS._progressStep + 1, psychoJS._progressTotal);
    const progressWidth = 1.8 * psychoJS._progressStep / psychoJS._progressTotal;
    psychoJS._progressBar.setSize([progressWidth, 0.025]);
    psychoJS._progressBar.setPos([-0.9 + progressWidth / 2, 0.94]);
    psychoJS.experiment.addData('sampleVideo.started', globalClock.getTime());
    sampleVideoMaxDuration = null
    // keep track of which components have finished
    sampleVideoComponents = [];
    sampleVideoComponents.push(samplevideo);
    sampleVideoComponents.push(nextbuttonSample);
    
    for (const thisComponent of sampleVideoComponents)
      if ('status' in thisComponent)
        thisComponent.status = PsychoJS.Status.NOT_STARTED;
    return Scheduler.Event.NEXT;
  }
}


function sampleVideoRoutineEachFrame() {
  return async function () {
    //--- Loop for each frame of Routine 'sampleVideo' ---
    // get current time
    t = sampleVideoClock.getTime();
    frameN = frameN + 1;// number of completed frames (so 0 is the first frame)
    // update/draw components on each frame
    
    // *samplevideo* updates
    if (t >= 0.0 && samplevideo.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      samplevideo.tStart = t;  // (not accounting for frame time here)
      samplevideo.frameNStart = frameN;  // exact frame index
      
      samplevideo.setAutoDraw(true);
      samplevideo.play();
    }
    
    
    // *nextbuttonSample* updates
    if (t >= 0 && nextbuttonSample.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      nextbuttonSample.tStart = t;  // (not accounting for frame time here)
      nextbuttonSample.frameNStart = frameN;  // exact frame index
      
      nextbuttonSample.setAutoDraw(true);
    }
    
    
    // if nextbuttonSample is active this frame...
    if (nextbuttonSample.status === PsychoJS.Status.STARTED) {
    }
    
    if (nextbuttonSample.status === PsychoJS.Status.STARTED) {
      // check whether nextbuttonSample has been pressed
      if (nextbuttonSample.isClicked) {
        if (!nextbuttonSample.wasClicked) {
          // store time of first click
          nextbuttonSample.timesOn.push(nextbuttonSample.clock.getTime());
          // store time clicked until
          nextbuttonSample.timesOff.push(nextbuttonSample.clock.getTime());
        } else {
          // update time clicked until;
          nextbuttonSample.timesOff[nextbuttonSample.timesOff.length - 1] = nextbuttonSample.clock.getTime();
        }
        if (!nextbuttonSample.wasClicked) {
          // end routine when nextbuttonSample is clicked
          continueRoutine = false;
          
        }
        // if nextbuttonSample is still clicked next frame, it is not a new click
        nextbuttonSample.wasClicked = true;
      } else {
        // if nextbuttonSample is clicked next frame, it is a new click
        nextbuttonSample.wasClicked = false;
      }
    } else {
      // keep clock at 0 if nextbuttonSample hasn't started / has finished
      nextbuttonSample.clock.reset();
      // if nextbuttonSample is clicked next frame, it is a new click
      nextbuttonSample.wasClicked = false;
    }
    // Run 'Each Frame' code from ctlQ
    /* Syntax Error: Fix Python code */
    // check if the Routine should terminate
    if (!continueRoutine) {  // a component has requested a forced-end of Routine
      routineForceEnded = true;
      return Scheduler.Event.NEXT;
    }
    
    continueRoutine = false;  // reverts to True if at least one component still running
    for (const thisComponent of sampleVideoComponents)
      if ('status' in thisComponent && thisComponent.status !== PsychoJS.Status.FINISHED) {
        continueRoutine = true;
        break;
      }
    
    // refresh the screen if continuing
    if (continueRoutine) {
      return Scheduler.Event.FLIP_REPEAT;
    } else {
      return Scheduler.Event.NEXT;
    }
  };
}


function sampleVideoRoutineEnd(snapshot) {
  return async function () {
    //--- Ending Routine 'sampleVideo' ---
    for (const thisComponent of sampleVideoComponents) {
      if (typeof thisComponent.setAutoDraw === 'function') {
        thisComponent.setAutoDraw(false);
      }
    }
    psychoJS.experiment.addData('sampleVideo.stopped', globalClock.getTime());
    samplevideo.stop();  // ensure movie has stopped at end of Routine
    psychoJS.experiment.addData('nextbuttonSample.numClicks', nextbuttonSample.numClicks);
    psychoJS.experiment.addData('nextbuttonSample.timesOn', nextbuttonSample.timesOn);
    psychoJS.experiment.addData('nextbuttonSample.timesOff', nextbuttonSample.timesOff);
    // the Routine "sampleVideo" was not non-slip safe, so reset the non-slip timer
    routineTimer.reset();
    
    // Routines running outside a loop should always advance the datafile row
    if (currentLoop === psychoJS.experiment) {
      psychoJS.experiment.nextEntry(snapshot);
    }
    return Scheduler.Event.NEXT;
  }
}


var sampleQuestionsTrials;
function sampleQuestionsTrialsLoopBegin(sampleQuestionsTrialsLoopScheduler, snapshot) {
  return async function() {
    TrialHandler.fromSnapshot(snapshot); // update internal variables (.thisN etc) of the loop
    
    // set up handler to look after randomisation of conditions etc
    sampleQuestionsTrials = new TrialHandler({
      psychoJS: psychoJS,
      nReps: 1, method: TrialHandler.Method.SEQUENTIAL,
      extraInfo: expInfo, originPath: undefined,
      trialList: 'samplequestions.xlsx',
      seed: undefined, name: 'sampleQuestionsTrials'
    });
    psychoJS.experiment.addLoop(sampleQuestionsTrials); // add the loop to the experiment
    currentLoop = sampleQuestionsTrials;  // we're now the current loop
    
    // Schedule all the trials in the trialList:
    for (const thisSampleQuestionsTrial of sampleQuestionsTrials) {
      snapshot = sampleQuestionsTrials.getSnapshot();
      sampleQuestionsTrialsLoopScheduler.add(importConditions(snapshot));
      sampleQuestionsTrialsLoopScheduler.add(SampleQuestionsRoutineBegin(snapshot));
      sampleQuestionsTrialsLoopScheduler.add(SampleQuestionsRoutineEachFrame());
      sampleQuestionsTrialsLoopScheduler.add(SampleQuestionsRoutineEnd(snapshot));
      sampleQuestionsTrialsLoopScheduler.add(sampleQuestionsTrialsLoopEndIteration(sampleQuestionsTrialsLoopScheduler, snapshot));
    }
    
    return Scheduler.Event.NEXT;
  }
}


async function sampleQuestionsTrialsLoopEnd() {
  // terminate loop
  psychoJS.experiment.removeLoop(sampleQuestionsTrials);
  // update the current loop from the ExperimentHandler
  if (psychoJS.experiment._unfinishedLoops.length>0)
    currentLoop = psychoJS.experiment._unfinishedLoops.at(-1);
  else
    currentLoop = psychoJS.experiment;  // so we use addData from the experiment
  return Scheduler.Event.NEXT;
}


function sampleQuestionsTrialsLoopEndIteration(scheduler, snapshot) {
  // ------Prepare for next entry------
  return async function () {
    if (typeof snapshot !== 'undefined') {
      // ------Check if user ended loop early------
      if (snapshot.finished) {
        // Check for and save orphaned data
        if (psychoJS.experiment.isEntryEmpty()) {
          psychoJS.experiment.nextEntry(snapshot);
        }
        scheduler.stop();
      } else {
        psychoJS.experiment.nextEntry(snapshot);
      }
    return Scheduler.Event.NEXT;
    }
  };
}


var trials;
function trialsLoopBegin(trialsLoopScheduler, snapshot) {
  return async function() {
    TrialHandler.fromSnapshot(snapshot); // update internal variables (.thisN etc) of the loop
    
    // set up handler to look after randomisation of conditions etc
    trials = new TrialHandler({
      psychoJS: psychoJS,
      nReps: quizA_reps, method: TrialHandler.Method.SEQUENTIAL,
      extraInfo: expInfo, originPath: undefined,
      trialList: 'questionA.xlsx',
      seed: undefined, name: 'trials'
    });
    psychoJS.experiment.addLoop(trials); // add the loop to the experiment
    currentLoop = trials;  // we're now the current loop
    
    // Schedule all the trials in the trialList:
    for (const thisTrial of trials) {
      snapshot = trials.getSnapshot();
      trialsLoopScheduler.add(importConditions(snapshot));
      trialsLoopScheduler.add(QuizARoutineBegin(snapshot));
      trialsLoopScheduler.add(QuizARoutineEachFrame());
      trialsLoopScheduler.add(QuizARoutineEnd(snapshot));
      trialsLoopScheduler.add(trialsLoopEndIteration(trialsLoopScheduler, snapshot));
    }
    
    return Scheduler.Event.NEXT;
  }
}


async function trialsLoopEnd() {
  // terminate loop
  psychoJS.experiment.removeLoop(trials);
  // update the current loop from the ExperimentHandler
  if (psychoJS.experiment._unfinishedLoops.length>0)
    currentLoop = psychoJS.experiment._unfinishedLoops.at(-1);
  else
    currentLoop = psychoJS.experiment;  // so we use addData from the experiment
  return Scheduler.Event.NEXT;
}


function trialsLoopEndIteration(scheduler, snapshot) {
  // ------Prepare for next entry------
  return async function () {
    if (typeof snapshot !== 'undefined') {
      // ------Check if user ended loop early------
      if (snapshot.finished) {
        // Check for and save orphaned data
        if (psychoJS.experiment.isEntryEmpty()) {
          psychoJS.experiment.nextEntry(snapshot);
        }
        scheduler.stop();
      } else {
        psychoJS.experiment.nextEntry(snapshot);
      }
    return Scheduler.Event.NEXT;
    }
  };
}


var trials_2;
function trials_2LoopBegin(trials_2LoopScheduler, snapshot) {
  return async function() {
    TrialHandler.fromSnapshot(snapshot); // update internal variables (.thisN etc) of the loop
    
    // set up handler to look after randomisation of conditions etc
    trials_2 = new TrialHandler({
      psychoJS: psychoJS,
      nReps: quizB_reps, method: TrialHandler.Method.SEQUENTIAL,
      extraInfo: expInfo, originPath: undefined,
      trialList: 'questionB.xlsx',
      seed: undefined, name: 'trials_2'
    });
    psychoJS.experiment.addLoop(trials_2); // add the loop to the experiment
    currentLoop = trials_2;  // we're now the current loop
    
    // Schedule all the trials in the trialList:
    for (const thisTrial_2 of trials_2) {
      snapshot = trials_2.getSnapshot();
      trials_2LoopScheduler.add(importConditions(snapshot));
      trials_2LoopScheduler.add(QuizBRoutineBegin(snapshot));
      trials_2LoopScheduler.add(QuizBRoutineEachFrame());
      trials_2LoopScheduler.add(QuizBRoutineEnd(snapshot));
      trials_2LoopScheduler.add(trials_2LoopEndIteration(trials_2LoopScheduler, snapshot));
    }
    
    return Scheduler.Event.NEXT;
  }
}


async function trials_2LoopEnd() {
  // terminate loop
  psychoJS.experiment.removeLoop(trials_2);
  // update the current loop from the ExperimentHandler
  if (psychoJS.experiment._unfinishedLoops.length>0)
    currentLoop = psychoJS.experiment._unfinishedLoops.at(-1);
  else
    currentLoop = psychoJS.experiment;  // so we use addData from the experiment
  return Scheduler.Event.NEXT;
}


function trials_2LoopEndIteration(scheduler, snapshot) {
  // ------Prepare for next entry------
  return async function () {
    if (typeof snapshot !== 'undefined') {
      // ------Check if user ended loop early------
      if (snapshot.finished) {
        // Check for and save orphaned data
        if (psychoJS.experiment.isEntryEmpty()) {
          psychoJS.experiment.nextEntry(snapshot);
        }
        scheduler.stop();
      } else {
        psychoJS.experiment.nextEntry(snapshot);
      }
    return Scheduler.Event.NEXT;
    }
  };
}


var trials_3;
function trials_3LoopBegin(trials_3LoopScheduler, snapshot) {
  return async function() {
    TrialHandler.fromSnapshot(snapshot); // update internal variables (.thisN etc) of the loop
    
    // set up handler to look after randomisation of conditions etc
    trials_3 = new TrialHandler({
      psychoJS: psychoJS,
      nReps: quizC_reps, method: TrialHandler.Method.SEQUENTIAL,
      extraInfo: expInfo, originPath: undefined,
      trialList: 'questionC.xlsx',
      seed: undefined, name: 'trials_3'
    });
    psychoJS.experiment.addLoop(trials_3); // add the loop to the experiment
    currentLoop = trials_3;  // we're now the current loop
    
    // Schedule all the trials in the trialList:
    for (const thisTrial_3 of trials_3) {
      snapshot = trials_3.getSnapshot();
      trials_3LoopScheduler.add(importConditions(snapshot));
      trials_3LoopScheduler.add(QuizCRoutineBegin(snapshot));
      trials_3LoopScheduler.add(QuizCRoutineEachFrame());
      trials_3LoopScheduler.add(QuizCRoutineEnd(snapshot));
      trials_3LoopScheduler.add(trials_3LoopEndIteration(trials_3LoopScheduler, snapshot));
    }
    
    return Scheduler.Event.NEXT;
  }
}


async function trials_3LoopEnd() {
  // terminate loop
  psychoJS.experiment.removeLoop(trials_3);
  // update the current loop from the ExperimentHandler
  if (psychoJS.experiment._unfinishedLoops.length>0)
    currentLoop = psychoJS.experiment._unfinishedLoops.at(-1);
  else
    currentLoop = psychoJS.experiment;  // so we use addData from the experiment
  return Scheduler.Event.NEXT;
}


function trials_3LoopEndIteration(scheduler, snapshot) {
  // ------Prepare for next entry------
  return async function () {
    if (typeof snapshot !== 'undefined') {
      // ------Check if user ended loop early------
      if (snapshot.finished) {
        // Check for and save orphaned data
        if (psychoJS.experiment.isEntryEmpty()) {
          psychoJS.experiment.nextEntry(snapshot);
        }
        scheduler.stop();
      } else {
        psychoJS.experiment.nextEntry(snapshot);
      }
    return Scheduler.Event.NEXT;
    }
  };
}


var likertLoop;
function likertLoopLoopBegin(likertLoopLoopScheduler, snapshot) {
  return async function() {
    TrialHandler.fromSnapshot(snapshot); // update internal variables (.thisN etc) of the loop
    
    // set up handler to look after randomisation of conditions etc
    likertLoop = new TrialHandler({
      psychoJS: psychoJS,
      nReps: 1, method: TrialHandler.Method.SEQUENTIAL,
      extraInfo: expInfo, originPath: undefined,
      trialList: 'likert_items.xlsx',
      seed: undefined, name: 'likertLoop'
    });
    psychoJS.experiment.addLoop(likertLoop); // add the loop to the experiment
    currentLoop = likertLoop;  // we're now the current loop
    
    // Schedule all the trials in the trialList:
    for (const thisLikertLoop of likertLoop) {
      snapshot = likertLoop.getSnapshot();
      likertLoopLoopScheduler.add(importConditions(snapshot));
      likertLoopLoopScheduler.add(likertRoutineBegin(snapshot));
      likertLoopLoopScheduler.add(likertRoutineEachFrame());
      likertLoopLoopScheduler.add(likertRoutineEnd(snapshot));
      likertLoopLoopScheduler.add(likertLoopLoopEndIteration(likertLoopLoopScheduler, snapshot));
    }
    
    return Scheduler.Event.NEXT;
  }
}


async function likertLoopLoopEnd() {
  // terminate loop
  psychoJS.experiment.removeLoop(likertLoop);
  // update the current loop from the ExperimentHandler
  if (psychoJS.experiment._unfinishedLoops.length>0)
    currentLoop = psychoJS.experiment._unfinishedLoops.at(-1);
  else
    currentLoop = psychoJS.experiment;  // so we use addData from the experiment
  return Scheduler.Event.NEXT;
}


function likertLoopLoopEndIteration(scheduler, snapshot) {
  // ------Prepare for next entry------
  return async function () {
    if (typeof snapshot !== 'undefined') {
      // ------Check if user ended loop early------
      if (snapshot.finished) {
        // Check for and save orphaned data
        if (psychoJS.experiment.isEntryEmpty()) {
          psychoJS.experiment.nextEntry(snapshot);
        }
        scheduler.stop();
      } else {
        psychoJS.experiment.nextEntry(snapshot);
      }
    return Scheduler.Event.NEXT;
    }
  };
}


var trials_4;
function trials_4LoopBegin(trials_4LoopScheduler, snapshot) {
  return async function() {
    TrialHandler.fromSnapshot(snapshot); // update internal variables (.thisN etc) of the loop
    
    // set up handler to look after randomisation of conditions etc
    trials_4 = new TrialHandler({
      psychoJS: psychoJS,
      nReps: 1, method: TrialHandler.Method.SEQUENTIAL,
      extraInfo: expInfo, originPath: undefined,
      trialList: 'DQ.xlsx',
      seed: undefined, name: 'trials_4'
    });
    psychoJS.experiment.addLoop(trials_4); // add the loop to the experiment
    currentLoop = trials_4;  // we're now the current loop
    
    // Schedule all the trials in the trialList:
    for (const thisTrial_4 of trials_4) {
      snapshot = trials_4.getSnapshot();
      trials_4LoopScheduler.add(importConditions(snapshot));
      trials_4LoopScheduler.add(demographicQuizRoutineBegin(snapshot));
      trials_4LoopScheduler.add(demographicQuizRoutineEachFrame());
      trials_4LoopScheduler.add(demographicQuizRoutineEnd(snapshot));
      trials_4LoopScheduler.add(trials_4LoopEndIteration(trials_4LoopScheduler, snapshot));
    }
    
    return Scheduler.Event.NEXT;
  }
}


async function trials_4LoopEnd() {
  // terminate loop
  psychoJS.experiment.removeLoop(trials_4);
  // update the current loop from the ExperimentHandler
  if (psychoJS.experiment._unfinishedLoops.length>0)
    currentLoop = psychoJS.experiment._unfinishedLoops.at(-1);
  else
    currentLoop = psychoJS.experiment;  // so we use addData from the experiment
  return Scheduler.Event.NEXT;
}


function trials_4LoopEndIteration(scheduler, snapshot) {
  // ------Prepare for next entry------
  return async function () {
    if (typeof snapshot !== 'undefined') {
      // ------Check if user ended loop early------
      if (snapshot.finished) {
        // Check for and save orphaned data
        if (psychoJS.experiment.isEntryEmpty()) {
          psychoJS.experiment.nextEntry(snapshot);
        }
        scheduler.stop();
      } else {
        psychoJS.experiment.nextEntry(snapshot);
      }
    return Scheduler.Event.NEXT;
    }
  };
}


var SampleQuestionsMaxDurationReached;
var selectedAnswer;
var mouseWasPressed;
var gotValidClick;
var SampleQuestionsMaxDuration;
var SampleQuestionsComponents;
function SampleQuestionsRoutineBegin(snapshot) {
  return async function () {
    TrialHandler.fromSnapshot(snapshot); // ensure that .thisN vals are up to date
    
    //--- Prepare to start Routine 'SampleQuestions' ---
    t = 0;
    frameN = -1;
    continueRoutine = true; // until we're told otherwise
    // keep track of whether this Routine was forcibly ended
    routineForceEnded = false;
    SampleQuestionsClock.reset();
    routineTimer.reset();
    SampleQuestionsMaxDurationReached = false;
    // update component parameters for each repeat
    // Run 'Begin Routine' code from progress_SampleQuestions
    psychoJS._progressStep = Math.min(psychoJS._progressStep + 1, psychoJS._progressTotal);
    const progressWidth = 1.8 * psychoJS._progressStep / psychoJS._progressTotal;
    psychoJS._progressBar.setSize([progressWidth, 0.025]);
    psychoJS._progressBar.setPos([-0.9 + progressWidth / 2, 0.94]);
    // Run 'Begin Routine' code from code_sampleQuestions
    selectedAnswer = null;
    questionTransitionOverlay = startQuestionTransition();
    mouseWasPressed = false;
    sampleBoxA.fillColor = "white";
    sampleBoxB.fillColor = "white";
    sampleBoxC.fillColor = "white";
    sampleBoxD.fillColor = "white";
    nextSampleQuestion.fillColor = "white";
    nextSampleQuestion.opacity = 0;
    
    // reset nextSampleQuestion to account for continued clicks & clear times on/off
    nextSampleQuestion.reset()
    samplequestionA.setText(question);
    samplequestionchoiceA.setText(A);
    samplequestionchoiceB.setText(B);
    samplequestionchoiceC.setText(C);
    samplequestionchoiceD.setText(D);
    // setup some python lists for storing info about the sampleQuestionMouse
    sampleQuestionMouse.clicked_name = [];
    gotValidClick = false; // until a click is received
    psychoJS.experiment.addData('SampleQuestions.started', globalClock.getTime());
    SampleQuestionsMaxDuration = null
    // keep track of which components have finished
    SampleQuestionsComponents = [];
    SampleQuestionsComponents.push(nextSampleQuestion);
    SampleQuestionsComponents.push(samplequestionA);
    SampleQuestionsComponents.push(sampleBoxA);
    SampleQuestionsComponents.push(samplequestionchoiceA);
    SampleQuestionsComponents.push(sampleBoxB);
    SampleQuestionsComponents.push(samplequestionchoiceB);
    SampleQuestionsComponents.push(sampleBoxC);
    SampleQuestionsComponents.push(samplequestionchoiceC);
    SampleQuestionsComponents.push(sampleBoxD);
    SampleQuestionsComponents.push(samplequestionchoiceD);
    SampleQuestionsComponents.push(sampleQuestionMouse);
    
    for (const thisComponent of SampleQuestionsComponents)
      if ('status' in thisComponent)
        thisComponent.status = PsychoJS.Status.NOT_STARTED;
    return Scheduler.Event.NEXT;
  }
}


var buttons;
var mouseDown;
function SampleQuestionsRoutineEachFrame() {
  return async function () {
    //--- Loop for each frame of Routine 'SampleQuestions' ---
    // get current time
    t = SampleQuestionsClock.getTime();
    frameN = frameN + 1;// number of completed frames (so 0 is the first frame)
    questionTransitionOverlay = updateQuestionTransition(questionTransitionOverlay, t);
    // update/draw components on each frame
    // Run 'Each Frame' code from code_sampleQuestions
    buttons = sampleQuestionMouse.getPressed();
    mouseDown = buttons[0];
    if ((mouseDown && (! mouseWasPressed) && questionTransitionOverlay === null)) {
        if (sampleQuestionMouse.isPressedIn(sampleBoxA)) {
            selectedAnswer = "A";
        } else {
            if (sampleQuestionMouse.isPressedIn(sampleBoxB)) {
                selectedAnswer = "B";
            } else {
                if (sampleQuestionMouse.isPressedIn(sampleBoxC)) {
                    selectedAnswer = "C";
                } else {
                    if (sampleQuestionMouse.isPressedIn(sampleBoxD)) {
                        selectedAnswer = "D";
                    }
                }
            }
        }
        sampleBoxA.fillColor = "white";
        sampleBoxB.fillColor = "white";
        sampleBoxC.fillColor = "white";
        sampleBoxD.fillColor = "white";
        if ((selectedAnswer === "A")) {
            sampleBoxA.fillColor = "lightblue";
        } else {
            if ((selectedAnswer === "B")) {
                sampleBoxB.fillColor = "lightblue";
            } else {
                if ((selectedAnswer === "C")) {
                    sampleBoxC.fillColor = "lightblue";
                } else {
                    if ((selectedAnswer === "D")) {
                        sampleBoxD.fillColor = "lightblue";
                    }
                }
            }
        }
        if (sampleQuestionMouse.isPressedIn(nextSampleQuestion)) {
            if ((selectedAnswer !== null)) {
                if (sampleQuestionsTrials.thisN + 1 < sampleQuestionsTrials.nTotal) await captureQuestionTransition();
                continueRoutine = false;
            }
        }
    }
    sampleBoxA.fillColor = (selectedAnswer === 'A') ? 'lightblue' : (sampleBoxA.contains(sampleQuestionMouse) ? 'lightgray' : 'white');
    sampleBoxB.fillColor = (selectedAnswer === 'B') ? 'lightblue' : (sampleBoxB.contains(sampleQuestionMouse) ? 'lightgray' : 'white');
    sampleBoxC.fillColor = (selectedAnswer === 'C') ? 'lightblue' : (sampleBoxC.contains(sampleQuestionMouse) ? 'lightgray' : 'white');
    sampleBoxD.fillColor = (selectedAnswer === 'D') ? 'lightblue' : (sampleBoxD.contains(sampleQuestionMouse) ? 'lightgray' : 'white');
    mouseWasPressed = mouseDown;
    nextSampleQuestion.opacity = ((selectedAnswer === null) ? 0 : 1.0);
    
    // Run 'Each Frame' code from cq_sampleQuestions
    /* Syntax Error: Fix Python code */
    
    // *nextSampleQuestion* updates
    if (((selectedAnswer !== null)) && nextSampleQuestion.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      nextSampleQuestion.tStart = t;  // (not accounting for frame time here)
      nextSampleQuestion.frameNStart = frameN;  // exact frame index
      
      nextSampleQuestion.setAutoDraw(true);
    }
    
    
    // if nextSampleQuestion is active this frame...
    if (nextSampleQuestion.status === PsychoJS.Status.STARTED) {
    }
    
    if (nextSampleQuestion.status === PsychoJS.Status.STARTED) {
      // check whether nextSampleQuestion has been pressed
      if (nextSampleQuestion.isClicked) {
        if (!nextSampleQuestion.wasClicked) {
          // store time of first click
          nextSampleQuestion.timesOn.push(nextSampleQuestion.clock.getTime());
          // store time clicked until
          nextSampleQuestion.timesOff.push(nextSampleQuestion.clock.getTime());
        } else {
          // update time clicked until;
          nextSampleQuestion.timesOff[nextSampleQuestion.timesOff.length - 1] = nextSampleQuestion.clock.getTime();
        }
        if (!nextSampleQuestion.wasClicked) {
          
        }
        // if nextSampleQuestion is still clicked next frame, it is not a new click
        nextSampleQuestion.wasClicked = true;
      } else {
        // if nextSampleQuestion is clicked next frame, it is a new click
        nextSampleQuestion.wasClicked = false;
      }
    } else {
      // keep clock at 0 if nextSampleQuestion hasn't started / has finished
      nextSampleQuestion.clock.reset();
      // if nextSampleQuestion is clicked next frame, it is a new click
      nextSampleQuestion.wasClicked = false;
    }
    
    // *samplequestionA* updates
    if (t >= 0.0 && samplequestionA.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      samplequestionA.tStart = t;  // (not accounting for frame time here)
      samplequestionA.frameNStart = frameN;  // exact frame index
      
      samplequestionA.setAutoDraw(true);
    }
    
    
    // if samplequestionA is active this frame...
    if (samplequestionA.status === PsychoJS.Status.STARTED) {
    }
    
    
    // *sampleBoxA* updates
    if (t >= 0.0 && sampleBoxA.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      sampleBoxA.tStart = t;  // (not accounting for frame time here)
      sampleBoxA.frameNStart = frameN;  // exact frame index
      
      sampleBoxA.setAutoDraw(true);
    }
    
    
    // if sampleBoxA is active this frame...
    if (sampleBoxA.status === PsychoJS.Status.STARTED) {
    }
    
    
    // *samplequestionchoiceA* updates
    if (t >= 0.0 && samplequestionchoiceA.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      samplequestionchoiceA.tStart = t;  // (not accounting for frame time here)
      samplequestionchoiceA.frameNStart = frameN;  // exact frame index
      
      samplequestionchoiceA.setAutoDraw(true);
    }
    
    
    // if samplequestionchoiceA is active this frame...
    if (samplequestionchoiceA.status === PsychoJS.Status.STARTED) {
    }
    
    
    // *sampleBoxB* updates
    if (t >= 0.0 && sampleBoxB.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      sampleBoxB.tStart = t;  // (not accounting for frame time here)
      sampleBoxB.frameNStart = frameN;  // exact frame index
      
      sampleBoxB.setAutoDraw(true);
    }
    
    
    // if sampleBoxB is active this frame...
    if (sampleBoxB.status === PsychoJS.Status.STARTED) {
    }
    
    
    // *samplequestionchoiceB* updates
    if (t >= 0.0 && samplequestionchoiceB.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      samplequestionchoiceB.tStart = t;  // (not accounting for frame time here)
      samplequestionchoiceB.frameNStart = frameN;  // exact frame index
      
      samplequestionchoiceB.setAutoDraw(true);
    }
    
    
    // if samplequestionchoiceB is active this frame...
    if (samplequestionchoiceB.status === PsychoJS.Status.STARTED) {
    }
    
    
    // *sampleBoxC* updates
    if (t >= 0.0 && sampleBoxC.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      sampleBoxC.tStart = t;  // (not accounting for frame time here)
      sampleBoxC.frameNStart = frameN;  // exact frame index
      
      sampleBoxC.setAutoDraw(true);
    }
    
    
    // if sampleBoxC is active this frame...
    if (sampleBoxC.status === PsychoJS.Status.STARTED) {
    }
    
    
    // *samplequestionchoiceC* updates
    if (t >= 0.0 && samplequestionchoiceC.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      samplequestionchoiceC.tStart = t;  // (not accounting for frame time here)
      samplequestionchoiceC.frameNStart = frameN;  // exact frame index
      
      samplequestionchoiceC.setAutoDraw(true);
    }
    
    
    // if samplequestionchoiceC is active this frame...
    if (samplequestionchoiceC.status === PsychoJS.Status.STARTED) {
    }
    
    
    // *sampleBoxD* updates
    if (t >= 0.0 && sampleBoxD.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      sampleBoxD.tStart = t;  // (not accounting for frame time here)
      sampleBoxD.frameNStart = frameN;  // exact frame index
      
      sampleBoxD.setAutoDraw(true);
    }
    
    
    // if sampleBoxD is active this frame...
    if (sampleBoxD.status === PsychoJS.Status.STARTED) {
    }
    
    
    // *samplequestionchoiceD* updates
    if (t >= 0.0 && samplequestionchoiceD.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      samplequestionchoiceD.tStart = t;  // (not accounting for frame time here)
      samplequestionchoiceD.frameNStart = frameN;  // exact frame index
      
      samplequestionchoiceD.setAutoDraw(true);
    }
    
    
    // if samplequestionchoiceD is active this frame...
    if (samplequestionchoiceD.status === PsychoJS.Status.STARTED) {
    }
    
    // check if the Routine should terminate
    if (!continueRoutine) {  // a component has requested a forced-end of Routine
      routineForceEnded = true;
      return Scheduler.Event.NEXT;
    }
    
    continueRoutine = false;  // reverts to True if at least one component still running
    for (const thisComponent of SampleQuestionsComponents)
      if ('status' in thisComponent && thisComponent.status !== PsychoJS.Status.FINISHED) {
        continueRoutine = true;
        break;
      }
    
    // refresh the screen if continuing
    if (continueRoutine) {
      return Scheduler.Event.FLIP_REPEAT;
    } else {
      return Scheduler.Event.NEXT;
    }
  };
}


var _mouseXYs;
var _mouseButtons;
var participant_answer;
function SampleQuestionsRoutineEnd(snapshot) {
  return async function () {
    //--- Ending Routine 'SampleQuestions' ---
    for (const thisComponent of SampleQuestionsComponents) {
      if (typeof thisComponent.setAutoDraw === 'function') {
        thisComponent.setAutoDraw(false);
      }
    }
    psychoJS.experiment.addData('SampleQuestions.stopped', globalClock.getTime());
    psychoJS.experiment.addData('nextSampleQuestion.numClicks', nextSampleQuestion.numClicks);
    psychoJS.experiment.addData('nextSampleQuestion.timesOn', nextSampleQuestion.timesOn);
    psychoJS.experiment.addData('nextSampleQuestion.timesOff', nextSampleQuestion.timesOff);
    // store data for psychoJS.experiment (ExperimentHandler)
    _mouseXYs = sampleQuestionMouse.getPos();
    _mouseButtons = sampleQuestionMouse.getPressed();
    psychoJS.experiment.addData('sampleQuestionMouse.x', _mouseXYs[0]);
    psychoJS.experiment.addData('sampleQuestionMouse.y', _mouseXYs[1]);
    psychoJS.experiment.addData('sampleQuestionMouse.leftButton', _mouseButtons[0]);
    psychoJS.experiment.addData('sampleQuestionMouse.midButton', _mouseButtons[1]);
    psychoJS.experiment.addData('sampleQuestionMouse.rightButton', _mouseButtons[2]);
    if (sampleQuestionMouse.clicked_name.length > 0) {
      psychoJS.experiment.addData('sampleQuestionMouse.clicked_name', sampleQuestionMouse.clicked_name[0]);}
    // Run 'End Routine' code from recordSampleQuestion
    if ((selectedAnswer === null)) {
        participant_answer = "No answer";
    } else {
        participant_answer = selectedAnswer;
    }
    psychoJS.experiment.addData("participant_answer", participant_answer);
    psychoJS.experiment.addData("correct_answer", correct);
    psychoJS.experiment.addData("is_correct", ((participant_answer !== "No answer") ? Number.parseInt((participant_answer === correct)) : 0));
    
    // the Routine "SampleQuestions" was not non-slip safe, so reset the non-slip timer
    routineTimer.reset();
    
    // Routines running outside a loop should always advance the datafile row
    if (currentLoop === psychoJS.experiment) {
      psychoJS.experiment.nextEntry(snapshot);
    }
    return Scheduler.Event.NEXT;
  }
}


var intstructionforRealVideoMaxDurationReached;
var intstructionforRealVideoMaxDuration;
var intstructionforRealVideoComponents;
function intstructionforRealVideoRoutineBegin(snapshot) {
  return async function () {
    TrialHandler.fromSnapshot(snapshot); // ensure that .thisN vals are up to date
    
    //--- Prepare to start Routine 'intstructionforRealVideo' ---
    t = 0;
    frameN = -1;
    continueRoutine = true; // until we're told otherwise
    // keep track of whether this Routine was forcibly ended
    routineForceEnded = false;
    intstructionforRealVideoClock.reset();
    routineTimer.reset();
    intstructionforRealVideoMaxDurationReached = false;
    // update component parameters for each repeat
    // reset next_rv to account for continued clicks & clear times on/off
    next_rv.reset()
    // Run 'Begin Routine' code from progress_rv
    psychoJS._progressStep = Math.min(psychoJS._progressStep + 1, psychoJS._progressTotal);
    const progressWidth = 1.8 * psychoJS._progressStep / psychoJS._progressTotal;
    psychoJS._progressBar.setSize([progressWidth, 0.025]);
    psychoJS._progressBar.setPos([-0.9 + progressWidth / 2, 0.94]);
    psychoJS.experiment.addData('intstructionforRealVideo.started', globalClock.getTime());
    intstructionforRealVideoMaxDuration = null
    // keep track of which components have finished
    intstructionforRealVideoComponents = [];
    intstructionforRealVideoComponents.push(rv_text);
    intstructionforRealVideoComponents.push(next_rv);
    
    for (const thisComponent of intstructionforRealVideoComponents)
      if ('status' in thisComponent)
        thisComponent.status = PsychoJS.Status.NOT_STARTED;
    return Scheduler.Event.NEXT;
  }
}


function intstructionforRealVideoRoutineEachFrame() {
  return async function () {
    //--- Loop for each frame of Routine 'intstructionforRealVideo' ---
    // get current time
    t = intstructionforRealVideoClock.getTime();
    frameN = frameN + 1;// number of completed frames (so 0 is the first frame)
    // update/draw components on each frame
    
    // *rv_text* updates
    if (t >= 0.0 && rv_text.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      rv_text.tStart = t;  // (not accounting for frame time here)
      rv_text.frameNStart = frameN;  // exact frame index
      
      rv_text.setAutoDraw(true);
    }
    
    
    // if rv_text is active this frame...
    if (rv_text.status === PsychoJS.Status.STARTED) {
    }
    
    
    // *next_rv* updates
    if (t >= 0 && next_rv.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      next_rv.tStart = t;  // (not accounting for frame time here)
      next_rv.frameNStart = frameN;  // exact frame index
      
      next_rv.setAutoDraw(true);
    }
    
    
    // if next_rv is active this frame...
    if (next_rv.status === PsychoJS.Status.STARTED) {
    }
    
    if (next_rv.status === PsychoJS.Status.STARTED) {
      // check whether next_rv has been pressed
      if (next_rv.isClicked) {
        if (!next_rv.wasClicked) {
          // store time of first click
          next_rv.timesOn.push(next_rv.clock.getTime());
          // store time clicked until
          next_rv.timesOff.push(next_rv.clock.getTime());
        } else {
          // update time clicked until;
          next_rv.timesOff[next_rv.timesOff.length - 1] = next_rv.clock.getTime();
        }
        if (!next_rv.wasClicked) {
          // end routine when next_rv is clicked
          continueRoutine = false;
          
        }
        // if next_rv is still clicked next frame, it is not a new click
        next_rv.wasClicked = true;
      } else {
        // if next_rv is clicked next frame, it is a new click
        next_rv.wasClicked = false;
      }
    } else {
      // keep clock at 0 if next_rv hasn't started / has finished
      next_rv.clock.reset();
      // if next_rv is clicked next frame, it is a new click
      next_rv.wasClicked = false;
    }
    // Run 'Each Frame' code from cq_rv
    /* Syntax Error: Fix Python code */
    // check if the Routine should terminate
    if (!continueRoutine) {  // a component has requested a forced-end of Routine
      routineForceEnded = true;
      return Scheduler.Event.NEXT;
    }
    
    continueRoutine = false;  // reverts to True if at least one component still running
    for (const thisComponent of intstructionforRealVideoComponents)
      if ('status' in thisComponent && thisComponent.status !== PsychoJS.Status.FINISHED) {
        continueRoutine = true;
        break;
      }
    
    // refresh the screen if continuing
    if (continueRoutine) {
      return Scheduler.Event.FLIP_REPEAT;
    } else {
      return Scheduler.Event.NEXT;
    }
  };
}


function intstructionforRealVideoRoutineEnd(snapshot) {
  return async function () {
    //--- Ending Routine 'intstructionforRealVideo' ---
    for (const thisComponent of intstructionforRealVideoComponents) {
      if (typeof thisComponent.setAutoDraw === 'function') {
        thisComponent.setAutoDraw(false);
      }
    }
    psychoJS.experiment.addData('intstructionforRealVideo.stopped', globalClock.getTime());
    psychoJS.experiment.addData('next_rv.numClicks', next_rv.numClicks);
    psychoJS.experiment.addData('next_rv.timesOn', next_rv.timesOn);
    psychoJS.experiment.addData('next_rv.timesOff', next_rv.timesOff);
    // the Routine "intstructionforRealVideo" was not non-slip safe, so reset the non-slip timer
    routineTimer.reset();
    
    // Routines running outside a loop should always advance the datafile row
    if (currentLoop === psychoJS.experiment) {
      psychoJS.experiment.nextEntry(snapshot);
    }
    return Scheduler.Event.NEXT;
  }
}


var videoAssignmentMaxDurationReached;
var videoAssignmentMaxDuration;
var videoAssignmentComponents;
function videoAssignmentRoutineBegin(snapshot) {
  return async function () {
    TrialHandler.fromSnapshot(snapshot); // ensure that .thisN vals are up to date
    
    //--- Prepare to start Routine 'videoAssignment' ---
    t = 0;
    frameN = -1;
    continueRoutine = true; // until we're told otherwise
    // keep track of whether this Routine was forcibly ended
    routineForceEnded = false;
    videoAssignmentClock.reset();
    routineTimer.reset();
    videoAssignmentMaxDurationReached = false;
    // update component parameters for each repeat
    // Run 'Begin Routine' code from progress_videoAssignment
    psychoJS._progressStep = Math.min(psychoJS._progressStep + 1, psychoJS._progressTotal);
    const progressWidth = 1.8 * psychoJS._progressStep / psychoJS._progressTotal;
    psychoJS._progressBar.setSize([progressWidth, 0.025]);
    psychoJS._progressBar.setPos([-0.9 + progressWidth / 2, 0.94]);
    psychoJS.experiment.addData('videoAssignment.started', globalClock.getTime());
    videoAssignmentMaxDuration = null
    // keep track of which components have finished
    videoAssignmentComponents = [];
    
    for (const thisComponent of videoAssignmentComponents)
      if ('status' in thisComponent)
        thisComponent.status = PsychoJS.Status.NOT_STARTED;
    return Scheduler.Event.NEXT;
  }
}


function videoAssignmentRoutineEachFrame() {
  return async function () {
    //--- Loop for each frame of Routine 'videoAssignment' ---
    // get current time
    t = videoAssignmentClock.getTime();
    frameN = frameN + 1;// number of completed frames (so 0 is the first frame)
    // update/draw components on each frame
    // Run 'Each Frame' code from ctrlQ
    /* Syntax Error: Fix Python code */
    // check if the Routine should terminate
    if (!continueRoutine) {  // a component has requested a forced-end of Routine
      routineForceEnded = true;
      return Scheduler.Event.NEXT;
    }
    
    continueRoutine = false;  // reverts to True if at least one component still running
    for (const thisComponent of videoAssignmentComponents)
      if ('status' in thisComponent && thisComponent.status !== PsychoJS.Status.FINISHED) {
        continueRoutine = true;
        break;
      }
    
    // refresh the screen if continuing
    if (continueRoutine) {
      return Scheduler.Event.FLIP_REPEAT;
    } else {
      return Scheduler.Event.NEXT;
    }
  };
}


function videoAssignmentRoutineEnd(snapshot) {
  return async function () {
    //--- Ending Routine 'videoAssignment' ---
    for (const thisComponent of videoAssignmentComponents) {
      if (typeof thisComponent.setAutoDraw === 'function') {
        thisComponent.setAutoDraw(false);
      }
    }
    psychoJS.experiment.addData('videoAssignment.stopped', globalClock.getTime());
    // the Routine "videoAssignment" was not non-slip safe, so reset the non-slip timer
    routineTimer.reset();
    
    // Routines running outside a loop should always advance the datafile row
    if (currentLoop === psychoJS.experiment) {
      psychoJS.experiment.nextEntry(snapshot);
    }
    return Scheduler.Event.NEXT;
  }
}


var videoMaxDurationReached;
var videoMaxDuration;
var videoComponents;
function videoRoutineBegin(snapshot) {
  return async function () {
    TrialHandler.fromSnapshot(snapshot); // ensure that .thisN vals are up to date
    
    //--- Prepare to start Routine 'video' ---
    t = 0;
    frameN = -1;
    continueRoutine = true; // until we're told otherwise
    // keep track of whether this Routine was forcibly ended
    routineForceEnded = false;
    videoClock.reset();
    routineTimer.reset();
    videoMaxDurationReached = false;
    // update component parameters for each repeat
    // Run 'Begin Routine' code from code_3
    psychoJS._progressBackground.setAutoDraw(false);
    psychoJS._progressBar.setAutoDraw(false);
    movie.setMovie(video_to_play);
    // reset nextVideo to account for continued clicks & clear times on/off
    nextVideo.reset()
    psychoJS.experiment.addData('video.started', globalClock.getTime());
    videoMaxDuration = null
    // keep track of which components have finished
    videoComponents = [];
    videoComponents.push(movie);
    videoComponents.push(nextVideo);
    videoComponents.push(rq_text_2);
    
    for (const thisComponent of videoComponents)
      if ('status' in thisComponent)
        thisComponent.status = PsychoJS.Status.NOT_STARTED;
    return Scheduler.Event.NEXT;
  }
}


function videoRoutineEachFrame() {
  return async function () {
    //--- Loop for each frame of Routine 'video' ---
    // get current time
    t = videoClock.getTime();
    frameN = frameN + 1;// number of completed frames (so 0 is the first frame)
    // update/draw components on each frame
    // Run 'Each Frame' code from code_3
    /* Syntax Error: Fix Python code */
    
    // *movie* updates
    if (t >= 0 && movie.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      movie.tStart = t;  // (not accounting for frame time here)
      movie.frameNStart = frameN;  // exact frame index
      
      movie.setAutoDraw(true);
      movie.play();
    }
    
    if (movie.status === PsychoJS.Status.FINISHED) {  // force-end the Routine
        continueRoutine = false;
    }
    
    // *nextVideo* updates
    if (t >= 0 && nextVideo.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      nextVideo.tStart = t;  // (not accounting for frame time here)
      nextVideo.frameNStart = frameN;  // exact frame index
      
      nextVideo.setAutoDraw(true);
    }
    
    
    // if nextVideo is active this frame...
    if (nextVideo.status === PsychoJS.Status.STARTED) {
    }
    
    if (nextVideo.status === PsychoJS.Status.STARTED) {
      // check whether nextVideo has been pressed
      if (nextVideo.isClicked) {
        if (!nextVideo.wasClicked) {
          // store time of first click
          nextVideo.timesOn.push(nextVideo.clock.getTime());
          // store time clicked until
          nextVideo.timesOff.push(nextVideo.clock.getTime());
        } else {
          // update time clicked until;
          nextVideo.timesOff[nextVideo.timesOff.length - 1] = nextVideo.clock.getTime();
        }
        if (!nextVideo.wasClicked) {
          // end routine when nextVideo is clicked
          continueRoutine = false;
          
        }
        // if nextVideo is still clicked next frame, it is not a new click
        nextVideo.wasClicked = true;
      } else {
        // if nextVideo is clicked next frame, it is a new click
        nextVideo.wasClicked = false;
      }
    } else {
      // keep clock at 0 if nextVideo hasn't started / has finished
      nextVideo.clock.reset();
      // if nextVideo is clicked next frame, it is a new click
      nextVideo.wasClicked = false;
    }
    
    // *rq_text_2* updates
    if ((movie.isFinished) && rq_text_2.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      rq_text_2.tStart = t;  // (not accounting for frame time here)
      rq_text_2.frameNStart = frameN;  // exact frame index
      
      rq_text_2.setAutoDraw(true);
    }
    
    
    // if rq_text_2 is active this frame...
    if (rq_text_2.status === PsychoJS.Status.STARTED) {
    }
    
    // check if the Routine should terminate
    if (!continueRoutine) {  // a component has requested a forced-end of Routine
      routineForceEnded = true;
      return Scheduler.Event.NEXT;
    }
    
    continueRoutine = false;  // reverts to True if at least one component still running
    for (const thisComponent of videoComponents)
      if ('status' in thisComponent && thisComponent.status !== PsychoJS.Status.FINISHED) {
        continueRoutine = true;
        break;
      }
    
    // refresh the screen if continuing
    if (continueRoutine) {
      return Scheduler.Event.FLIP_REPEAT;
    } else {
      return Scheduler.Event.NEXT;
    }
  };
}


function videoRoutineEnd(snapshot) {
  return async function () {
    //--- Ending Routine 'video' ---
    for (const thisComponent of videoComponents) {
      if (typeof thisComponent.setAutoDraw === 'function') {
        thisComponent.setAutoDraw(false);
      }
    }
    psychoJS.experiment.addData('video.stopped', globalClock.getTime());
    // Run 'End Routine' code from code_3
    psychoJS._progressBackground.setAutoDraw(true);
    psychoJS._progressBar.setAutoDraw(true);
    movie.stop();  // ensure movie has stopped at end of Routine
    psychoJS.experiment.addData('nextVideo.numClicks', nextVideo.numClicks);
    psychoJS.experiment.addData('nextVideo.timesOn', nextVideo.timesOn);
    psychoJS.experiment.addData('nextVideo.timesOff', nextVideo.timesOff);
    // the Routine "video" was not non-slip safe, so reset the non-slip timer
    routineTimer.reset();
    
    // Routines running outside a loop should always advance the datafile row
    if (currentLoop === psychoJS.experiment) {
      psychoJS.experiment.nextEntry(snapshot);
    }
    return Scheduler.Event.NEXT;
  }
}


var QuizAMaxDurationReached;
var selectedAnswers;
var answerBoxes_A;
var QuizAMaxDuration;
var QuizAComponents;
function QuizARoutineBegin(snapshot) {
  return async function () {
    TrialHandler.fromSnapshot(snapshot); // ensure that .thisN vals are up to date
    
    //--- Prepare to start Routine 'QuizA' ---
    t = 0;
    frameN = -1;
    continueRoutine = true; // until we're told otherwise
    // keep track of whether this Routine was forcibly ended
    routineForceEnded = false;
    QuizAClock.reset();
    routineTimer.reset();
    QuizAMaxDurationReached = false;
    // update component parameters for each repeat
    // Run 'Begin Routine' code from progress_QuizA
    psychoJS._progressStep = Math.min(psychoJS._progressStep + 1, psychoJS._progressTotal);
    const progressWidth = 1.8 * psychoJS._progressStep / psychoJS._progressTotal;
    psychoJS._progressBar.setSize([progressWidth, 0.025]);
    psychoJS._progressBar.setPos([-0.9 + progressWidth / 2, 0.94]);
    // Run 'Begin Routine' code from code_11
    questionTransitionOverlay = startQuestionTransition();
    if (selected_video !== "[Original]MultiExecutableSoftwareSystem.mp4" && selected_video !== "[Animated]MultiExecutableSoftwareSystem.mp4") {
        continueRoutine = false;
    }
    selectedAnswers = [];
    mouseWasPressed = false;
    answerBoxes_A = [boxA, boxB, boxC, boxD, boxE_A];
    for (var resetIndex_A = 0; resetIndex_A < answerBoxes_A.length; resetIndex_A++) {
        answerBoxes_A[resetIndex_A].fillColor = 'white';
    }
    boxE_A.fillColor = 'white';
    choiceE_A.setText(E);
    boxE_A.setAutoDraw(true);
    choiceE_A.setAutoDraw(true);
    nextQuizA.fillColor = 'white';
    nextQuizA.opacity = 0;
    // reset nextQuizA to account for continued clicks & clear times on/off
    nextQuizA.reset()
    questionAText.setText(question);
    choiceA.setText(A);
    choiceB.setText(B);
    choiceC.setText(C);
    choiceD.setText(D);
    // setup some python lists for storing info about the mouse_2
    mouse_2.clicked_name = [];
    gotValidClick = false; // until a click is received
    psychoJS.experiment.addData('QuizA.started', globalClock.getTime());
    QuizAMaxDuration = null
    // keep track of which components have finished
    QuizAComponents = [];
    QuizAComponents.push(nextQuizA);
    QuizAComponents.push(questionAText);
    QuizAComponents.push(boxA);
    QuizAComponents.push(choiceA);
    QuizAComponents.push(boxB);
    QuizAComponents.push(choiceB);
    QuizAComponents.push(boxC);
    QuizAComponents.push(choiceC);
    QuizAComponents.push(boxD);
    QuizAComponents.push(choiceD);
    QuizAComponents.push(mouse_2);
    
    for (const thisComponent of QuizAComponents)
      if ('status' in thisComponent)
        thisComponent.status = PsychoJS.Status.NOT_STARTED;
    return Scheduler.Event.NEXT;
  }
}


function QuizARoutineEachFrame() {
  return async function () {
    //--- Loop for each frame of Routine 'QuizA' ---
    // get current time
    t = QuizAClock.getTime();
    frameN = frameN + 1;// number of completed frames (so 0 is the first frame)
    questionTransitionOverlay = updateQuestionTransition(questionTransitionOverlay, t);
    // update/draw components on each frame
    // Run 'Each Frame' code from code_11
    var buttons_A = mouse_2.getPressed();
    var mouseDown_A = buttons_A[0];
    if (mouseDown_A && !mouseWasPressed && questionTransitionOverlay === null) {
        for (var optionIndex_A = 0; optionIndex_A < answerBoxes_A.length; optionIndex_A++) {
            var answerNumber_A = optionIndex_A + 1;
            if (mouse_2.isPressedIn(answerBoxes_A[optionIndex_A])) {
                if (answerMode === 'multiple') {
                    var selectedIndex_A = selectedAnswers.indexOf(answerNumber_A);
                    if (selectedIndex_A >= 0) {
                        selectedAnswers.splice(selectedIndex_A, 1);
                    } else {
                        selectedAnswers.push(answerNumber_A);
                    }
                } else {
                    selectedAnswers = [answerNumber_A];
                }
                break;
            }
        }
        if (mouse_2.isPressedIn(nextQuizA) && selectedAnswers.length > 0) {
            await captureQuestionTransition();
            continueRoutine = false;
        }
    }
    for (var fillIndex_A = 0; fillIndex_A < answerBoxes_A.length; fillIndex_A++) {
        var fillNumber_A = fillIndex_A + 1;
        answerBoxes_A[fillIndex_A].fillColor = (selectedAnswers.indexOf(fillNumber_A) >= 0) ? 'lightblue' : (answerBoxes_A[fillIndex_A].contains(mouse_2) ? 'lightgray' : 'white');
    }
    mouseWasPressed = mouseDown_A;
    nextQuizA.opacity = (selectedAnswers.length === 0) ? 0 : 1.0;
    // Run 'Each Frame' code from cq
    /* Syntax Error: Fix Python code */
    
    // *nextQuizA* updates
    if (((selectedAnswers.length > 0)) && nextQuizA.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      nextQuizA.tStart = t;  // (not accounting for frame time here)
      nextQuizA.frameNStart = frameN;  // exact frame index
      
      nextQuizA.setAutoDraw(true);
    }
    
    
    // if nextQuizA is active this frame...
    if (nextQuizA.status === PsychoJS.Status.STARTED) {
    }
    
    if (nextQuizA.status === PsychoJS.Status.STARTED) {
      // check whether nextQuizA has been pressed
      if (nextQuizA.isClicked) {
        if (!nextQuizA.wasClicked) {
          // store time of first click
          nextQuizA.timesOn.push(nextQuizA.clock.getTime());
          // store time clicked until
          nextQuizA.timesOff.push(nextQuizA.clock.getTime());
        } else {
          // update time clicked until;
          nextQuizA.timesOff[nextQuizA.timesOff.length - 1] = nextQuizA.clock.getTime();
        }
        if (!nextQuizA.wasClicked) {
          
        }
        // if nextQuizA is still clicked next frame, it is not a new click
        nextQuizA.wasClicked = true;
      } else {
        // if nextQuizA is clicked next frame, it is a new click
        nextQuizA.wasClicked = false;
      }
    } else {
      // keep clock at 0 if nextQuizA hasn't started / has finished
      nextQuizA.clock.reset();
      // if nextQuizA is clicked next frame, it is a new click
      nextQuizA.wasClicked = false;
    }
    
    // *questionAText* updates
    if (t >= 0.0 && questionAText.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      questionAText.tStart = t;  // (not accounting for frame time here)
      questionAText.frameNStart = frameN;  // exact frame index
      
      questionAText.setAutoDraw(true);
    }
    
    
    // if questionAText is active this frame...
    if (questionAText.status === PsychoJS.Status.STARTED) {
    }
    
    
    // *boxA* updates
    if (t >= 0.0 && boxA.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      boxA.tStart = t;  // (not accounting for frame time here)
      boxA.frameNStart = frameN;  // exact frame index
      
      boxA.setAutoDraw(true);
    }
    
    
    // if boxA is active this frame...
    if (boxA.status === PsychoJS.Status.STARTED) {
    }
    
    
    // *choiceA* updates
    if (t >= 0.0 && choiceA.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      choiceA.tStart = t;  // (not accounting for frame time here)
      choiceA.frameNStart = frameN;  // exact frame index
      
      choiceA.setAutoDraw(true);
    }
    
    
    // if choiceA is active this frame...
    if (choiceA.status === PsychoJS.Status.STARTED) {
    }
    
    
    // *boxB* updates
    if (t >= 0.0 && boxB.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      boxB.tStart = t;  // (not accounting for frame time here)
      boxB.frameNStart = frameN;  // exact frame index
      
      boxB.setAutoDraw(true);
    }
    
    
    // if boxB is active this frame...
    if (boxB.status === PsychoJS.Status.STARTED) {
    }
    
    
    // *choiceB* updates
    if (t >= 0.0 && choiceB.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      choiceB.tStart = t;  // (not accounting for frame time here)
      choiceB.frameNStart = frameN;  // exact frame index
      
      choiceB.setAutoDraw(true);
    }
    
    
    // if choiceB is active this frame...
    if (choiceB.status === PsychoJS.Status.STARTED) {
    }
    
    
    // *boxC* updates
    if (t >= 0.0 && boxC.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      boxC.tStart = t;  // (not accounting for frame time here)
      boxC.frameNStart = frameN;  // exact frame index
      
      boxC.setAutoDraw(true);
    }
    
    
    // if boxC is active this frame...
    if (boxC.status === PsychoJS.Status.STARTED) {
    }
    
    
    // *choiceC* updates
    if (t >= 0.0 && choiceC.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      choiceC.tStart = t;  // (not accounting for frame time here)
      choiceC.frameNStart = frameN;  // exact frame index
      
      choiceC.setAutoDraw(true);
    }
    
    
    // if choiceC is active this frame...
    if (choiceC.status === PsychoJS.Status.STARTED) {
    }
    
    
    // *boxD* updates
    if (t >= 0.0 && boxD.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      boxD.tStart = t;  // (not accounting for frame time here)
      boxD.frameNStart = frameN;  // exact frame index
      
      boxD.setAutoDraw(true);
    }
    
    
    // if boxD is active this frame...
    if (boxD.status === PsychoJS.Status.STARTED) {
    }
    
    
    // *choiceD* updates
    if (t >= 0.0 && choiceD.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      choiceD.tStart = t;  // (not accounting for frame time here)
      choiceD.frameNStart = frameN;  // exact frame index
      
      choiceD.setAutoDraw(true);
    }
    
    
    // if choiceD is active this frame...
    if (choiceD.status === PsychoJS.Status.STARTED) {
    }
    
    // check if the Routine should terminate
    if (!continueRoutine) {  // a component has requested a forced-end of Routine
      routineForceEnded = true;
      return Scheduler.Event.NEXT;
    }
    
    continueRoutine = false;  // reverts to True if at least one component still running
    for (const thisComponent of QuizAComponents)
      if ('status' in thisComponent && thisComponent.status !== PsychoJS.Status.FINISHED) {
        continueRoutine = true;
        break;
      }
    
    // refresh the screen if continuing
    if (continueRoutine) {
      return Scheduler.Event.FLIP_REPEAT;
    } else {
      return Scheduler.Event.NEXT;
    }
  };
}


var itemScoresScore;
function QuizARoutineEnd(snapshot) {
  return async function () {
    //--- Ending Routine 'QuizA' ---
    for (const thisComponent of QuizAComponents) {
      if (typeof thisComponent.setAutoDraw === 'function') {
        thisComponent.setAutoDraw(false);
      }
    }
    psychoJS.experiment.addData('QuizA.stopped', globalClock.getTime());
    // Run 'End Routine' code from code_11
    boxE_A.setAutoDraw(false);
    choiceE_A.setAutoDraw(false);
    psychoJS.experiment.addData('nextQuizA.numClicks', nextQuizA.numClicks);
    psychoJS.experiment.addData('nextQuizA.timesOn', nextQuizA.timesOn);
    psychoJS.experiment.addData('nextQuizA.timesOff', nextQuizA.timesOff);
    // store data for psychoJS.experiment (ExperimentHandler)
    _mouseXYs = mouse_2.getPos();
    _mouseButtons = mouse_2.getPressed();
    psychoJS.experiment.addData('mouse_2.x', _mouseXYs[0]);
    psychoJS.experiment.addData('mouse_2.y', _mouseXYs[1]);
    psychoJS.experiment.addData('mouse_2.leftButton', _mouseButtons[0]);
    psychoJS.experiment.addData('mouse_2.midButton', _mouseButtons[1]);
    psychoJS.experiment.addData('mouse_2.rightButton', _mouseButtons[2]);
    if (mouse_2.clicked_name.length > 0) {
      psychoJS.experiment.addData('mouse_2.clicked_name', mouse_2.clicked_name[0]);}
    // Run 'End Routine' code from record
    var correctAnswersScore = String(correct).split(',').map(function(option) { return Number.parseInt(option.trim(), 10); });
    var participantAnswerScore = selectedAnswers.length ? selectedAnswers.slice().sort(function(a, b) { return a - b; }).join(',') : 'No answer';
    var itemScoresScore;
    if (answerMode === 'multiple') {
        itemScoresScore = [1, 2, 3, 4, 5].map(function(option) {
            return Number((selectedAnswers.indexOf(option) >= 0) === (correctAnswersScore.indexOf(option) >= 0));
        });
    } else {
        itemScoresScore = [1, 2, 3, 4, 5].map(function(option) {
            return Number(selectedAnswers.indexOf(option) >= 0 && correctAnswersScore.indexOf(option) >= 0);
        });
    }
    var questionScore = itemScoresScore.reduce(function(total, itemScore) { return total + itemScore; }, 0);
    var fractionScore = questionScore / (answerMode === 'multiple' ? 5 : 1);
    psychoJS.experiment.addData('participant_answer', participantAnswerScore);
    psychoJS.experiment.addData('correct_answer', correct);
    psychoJS.experiment.addData('answer_mode', answerMode);
    psychoJS.experiment.addData('question_score', questionScore);
    psychoJS.experiment.addData('fraction_score', fractionScore);
    psychoJS.experiment.addData('is_correct', Number(questionScore === (answerMode === 'multiple' ? 5 : 1)));
    itemScoresScore.forEach(function(itemScore, index) {
        psychoJS.experiment.addData('option_' + (index + 1) + '_score', itemScore);
    });
    // the Routine "QuizA" was not non-slip safe, so reset the non-slip timer
    routineTimer.reset();
    
    // Routines running outside a loop should always advance the datafile row
    if (currentLoop === psychoJS.experiment) {
      psychoJS.experiment.nextEntry(snapshot);
    }
    return Scheduler.Event.NEXT;
  }
}


var QuizBMaxDurationReached;
var answerBoxes_B;
var QuizBMaxDuration;
var QuizBComponents;
function QuizBRoutineBegin(snapshot) {
  return async function () {
    TrialHandler.fromSnapshot(snapshot); // ensure that .thisN vals are up to date
    
    //--- Prepare to start Routine 'QuizB' ---
    t = 0;
    frameN = -1;
    continueRoutine = true; // until we're told otherwise
    // keep track of whether this Routine was forcibly ended
    routineForceEnded = false;
    QuizBClock.reset();
    routineTimer.reset();
    QuizBMaxDurationReached = false;
    // update component parameters for each repeat
    // Run 'Begin Routine' code from progress_QuizB
    psychoJS._progressStep = Math.min(psychoJS._progressStep + 1, psychoJS._progressTotal);
    const progressWidth = 1.8 * psychoJS._progressStep / psychoJS._progressTotal;
    psychoJS._progressBar.setSize([progressWidth, 0.025]);
    psychoJS._progressBar.setPos([-0.9 + progressWidth / 2, 0.94]);
    // Run 'Begin Routine' code from code_12
    questionTransitionOverlay = startQuestionTransition();
    if (selected_video !== "[Original]VirtualReality2.mp4" && selected_video !== "[Animated]VirtualReality2.mp4") {
        continueRoutine = false;
    }
    selectedAnswers = [];
    mouseWasPressed = false;
    answerBoxes_B = [boxA_2, boxB_2, boxC_2, boxD_2, boxE_B];
    for (var resetIndex_B = 0; resetIndex_B < answerBoxes_B.length; resetIndex_B++) {
        answerBoxes_B[resetIndex_B].fillColor = 'white';
    }
    boxE_B.fillColor = 'white';
    choiceE_B.setText(E);
    boxE_B.setAutoDraw(true);
    choiceE_B.setAutoDraw(true);
    nextQuizB.fillColor = 'white';
    nextQuizB.opacity = 0;
    // reset nextQuizB to account for continued clicks & clear times on/off
    nextQuizB.reset()
    questionBText.setText(question);
    choiceA_2.setText(A);
    choiceB_2.setText(B);
    choiceC_2.setText(C);
    choiceD_2.setText(D);
    // setup some python lists for storing info about the mouse_3
    mouse_3.clicked_name = [];
    gotValidClick = false; // until a click is received
    psychoJS.experiment.addData('QuizB.started', globalClock.getTime());
    QuizBMaxDuration = null
    // keep track of which components have finished
    QuizBComponents = [];
    QuizBComponents.push(nextQuizB);
    QuizBComponents.push(questionBText);
    QuizBComponents.push(boxA_2);
    QuizBComponents.push(choiceA_2);
    QuizBComponents.push(boxB_2);
    QuizBComponents.push(choiceB_2);
    QuizBComponents.push(boxC_2);
    QuizBComponents.push(choiceC_2);
    QuizBComponents.push(boxD_2);
    QuizBComponents.push(choiceD_2);
    QuizBComponents.push(mouse_3);
    
    for (const thisComponent of QuizBComponents)
      if ('status' in thisComponent)
        thisComponent.status = PsychoJS.Status.NOT_STARTED;
    return Scheduler.Event.NEXT;
  }
}


function QuizBRoutineEachFrame() {
  return async function () {
    //--- Loop for each frame of Routine 'QuizB' ---
    // get current time
    t = QuizBClock.getTime();
    frameN = frameN + 1;// number of completed frames (so 0 is the first frame)
    questionTransitionOverlay = updateQuestionTransition(questionTransitionOverlay, t);
    // update/draw components on each frame
    // Run 'Each Frame' code from code_12
    var buttons_B = mouse_3.getPressed();
    var mouseDown_B = buttons_B[0];
    if (mouseDown_B && !mouseWasPressed && questionTransitionOverlay === null) {
        for (var optionIndex_B = 0; optionIndex_B < answerBoxes_B.length; optionIndex_B++) {
            var answerNumber_B = optionIndex_B + 1;
            if (mouse_3.isPressedIn(answerBoxes_B[optionIndex_B])) {
                if (answerMode === 'multiple') {
                    var selectedIndex_B = selectedAnswers.indexOf(answerNumber_B);
                    if (selectedIndex_B >= 0) {
                        selectedAnswers.splice(selectedIndex_B, 1);
                    } else {
                        selectedAnswers.push(answerNumber_B);
                    }
                } else {
                    selectedAnswers = [answerNumber_B];
                }
                break;
            }
        }
        if (mouse_3.isPressedIn(nextQuizB) && selectedAnswers.length > 0) {
            await captureQuestionTransition();
            continueRoutine = false;
        }
    }
    for (var fillIndex_B = 0; fillIndex_B < answerBoxes_B.length; fillIndex_B++) {
        var fillNumber_B = fillIndex_B + 1;
        answerBoxes_B[fillIndex_B].fillColor = (selectedAnswers.indexOf(fillNumber_B) >= 0) ? 'lightblue' : (answerBoxes_B[fillIndex_B].contains(mouse_3) ? 'lightgray' : 'white');
    }
    mouseWasPressed = mouseDown_B;
    nextQuizB.opacity = (selectedAnswers.length === 0) ? 0 : 1.0;
    // Run 'Each Frame' code from cq_2
    /* Syntax Error: Fix Python code */
    
    // *nextQuizB* updates
    if (((selectedAnswers.length > 0)) && nextQuizB.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      nextQuizB.tStart = t;  // (not accounting for frame time here)
      nextQuizB.frameNStart = frameN;  // exact frame index
      
      nextQuizB.setAutoDraw(true);
    }
    
    
    // if nextQuizB is active this frame...
    if (nextQuizB.status === PsychoJS.Status.STARTED) {
    }
    
    if (nextQuizB.status === PsychoJS.Status.STARTED) {
      // check whether nextQuizB has been pressed
      if (nextQuizB.isClicked) {
        if (!nextQuizB.wasClicked) {
          // store time of first click
          nextQuizB.timesOn.push(nextQuizB.clock.getTime());
          // store time clicked until
          nextQuizB.timesOff.push(nextQuizB.clock.getTime());
        } else {
          // update time clicked until;
          nextQuizB.timesOff[nextQuizB.timesOff.length - 1] = nextQuizB.clock.getTime();
        }
        if (!nextQuizB.wasClicked) {
          
        }
        // if nextQuizB is still clicked next frame, it is not a new click
        nextQuizB.wasClicked = true;
      } else {
        // if nextQuizB is clicked next frame, it is a new click
        nextQuizB.wasClicked = false;
      }
    } else {
      // keep clock at 0 if nextQuizB hasn't started / has finished
      nextQuizB.clock.reset();
      // if nextQuizB is clicked next frame, it is a new click
      nextQuizB.wasClicked = false;
    }
    
    // *questionBText* updates
    if (t >= 0.0 && questionBText.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      questionBText.tStart = t;  // (not accounting for frame time here)
      questionBText.frameNStart = frameN;  // exact frame index
      
      questionBText.setAutoDraw(true);
    }
    
    
    // if questionBText is active this frame...
    if (questionBText.status === PsychoJS.Status.STARTED) {
    }
    
    
    // *boxA_2* updates
    if (t >= 0.0 && boxA_2.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      boxA_2.tStart = t;  // (not accounting for frame time here)
      boxA_2.frameNStart = frameN;  // exact frame index
      
      boxA_2.setAutoDraw(true);
    }
    
    
    // if boxA_2 is active this frame...
    if (boxA_2.status === PsychoJS.Status.STARTED) {
    }
    
    
    // *choiceA_2* updates
    if (t >= 0.0 && choiceA_2.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      choiceA_2.tStart = t;  // (not accounting for frame time here)
      choiceA_2.frameNStart = frameN;  // exact frame index
      
      choiceA_2.setAutoDraw(true);
    }
    
    
    // if choiceA_2 is active this frame...
    if (choiceA_2.status === PsychoJS.Status.STARTED) {
    }
    
    
    // *boxB_2* updates
    if (t >= 0.0 && boxB_2.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      boxB_2.tStart = t;  // (not accounting for frame time here)
      boxB_2.frameNStart = frameN;  // exact frame index
      
      boxB_2.setAutoDraw(true);
    }
    
    
    // if boxB_2 is active this frame...
    if (boxB_2.status === PsychoJS.Status.STARTED) {
    }
    
    
    // *choiceB_2* updates
    if (t >= 0.0 && choiceB_2.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      choiceB_2.tStart = t;  // (not accounting for frame time here)
      choiceB_2.frameNStart = frameN;  // exact frame index
      
      choiceB_2.setAutoDraw(true);
    }
    
    
    // if choiceB_2 is active this frame...
    if (choiceB_2.status === PsychoJS.Status.STARTED) {
    }
    
    
    // *boxC_2* updates
    if (t >= 0.0 && boxC_2.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      boxC_2.tStart = t;  // (not accounting for frame time here)
      boxC_2.frameNStart = frameN;  // exact frame index
      
      boxC_2.setAutoDraw(true);
    }
    
    
    // if boxC_2 is active this frame...
    if (boxC_2.status === PsychoJS.Status.STARTED) {
    }
    
    
    // *choiceC_2* updates
    if (t >= 0.0 && choiceC_2.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      choiceC_2.tStart = t;  // (not accounting for frame time here)
      choiceC_2.frameNStart = frameN;  // exact frame index
      
      choiceC_2.setAutoDraw(true);
    }
    
    
    // if choiceC_2 is active this frame...
    if (choiceC_2.status === PsychoJS.Status.STARTED) {
    }
    
    
    // *boxD_2* updates
    if (t >= 0.0 && boxD_2.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      boxD_2.tStart = t;  // (not accounting for frame time here)
      boxD_2.frameNStart = frameN;  // exact frame index
      
      boxD_2.setAutoDraw(true);
    }
    
    
    // if boxD_2 is active this frame...
    if (boxD_2.status === PsychoJS.Status.STARTED) {
    }
    
    
    // *choiceD_2* updates
    if (t >= 0.0 && choiceD_2.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      choiceD_2.tStart = t;  // (not accounting for frame time here)
      choiceD_2.frameNStart = frameN;  // exact frame index
      
      choiceD_2.setAutoDraw(true);
    }
    
    
    // if choiceD_2 is active this frame...
    if (choiceD_2.status === PsychoJS.Status.STARTED) {
    }
    
    // check if the Routine should terminate
    if (!continueRoutine) {  // a component has requested a forced-end of Routine
      routineForceEnded = true;
      return Scheduler.Event.NEXT;
    }
    
    continueRoutine = false;  // reverts to True if at least one component still running
    for (const thisComponent of QuizBComponents)
      if ('status' in thisComponent && thisComponent.status !== PsychoJS.Status.FINISHED) {
        continueRoutine = true;
        break;
      }
    
    // refresh the screen if continuing
    if (continueRoutine) {
      return Scheduler.Event.FLIP_REPEAT;
    } else {
      return Scheduler.Event.NEXT;
    }
  };
}


function QuizBRoutineEnd(snapshot) {
  return async function () {
    //--- Ending Routine 'QuizB' ---
    for (const thisComponent of QuizBComponents) {
      if (typeof thisComponent.setAutoDraw === 'function') {
        thisComponent.setAutoDraw(false);
      }
    }
    psychoJS.experiment.addData('QuizB.stopped', globalClock.getTime());
    // Run 'End Routine' code from code_12
    boxE_B.setAutoDraw(false);
    choiceE_B.setAutoDraw(false);
    psychoJS.experiment.addData('nextQuizB.numClicks', nextQuizB.numClicks);
    psychoJS.experiment.addData('nextQuizB.timesOn', nextQuizB.timesOn);
    psychoJS.experiment.addData('nextQuizB.timesOff', nextQuizB.timesOff);
    // store data for psychoJS.experiment (ExperimentHandler)
    _mouseXYs = mouse_3.getPos();
    _mouseButtons = mouse_3.getPressed();
    psychoJS.experiment.addData('mouse_3.x', _mouseXYs[0]);
    psychoJS.experiment.addData('mouse_3.y', _mouseXYs[1]);
    psychoJS.experiment.addData('mouse_3.leftButton', _mouseButtons[0]);
    psychoJS.experiment.addData('mouse_3.midButton', _mouseButtons[1]);
    psychoJS.experiment.addData('mouse_3.rightButton', _mouseButtons[2]);
    if (mouse_3.clicked_name.length > 0) {
      psychoJS.experiment.addData('mouse_3.clicked_name', mouse_3.clicked_name[0]);}
    // Run 'End Routine' code from recordB
    var correctAnswersScore = String(correct).split(',').map(function(option) { return Number.parseInt(option.trim(), 10); });
    var participantAnswerScore = selectedAnswers.length ? selectedAnswers.slice().sort(function(a, b) { return a - b; }).join(',') : 'No answer';
    var itemScoresScore;
    if (answerMode === 'multiple') {
        itemScoresScore = [1, 2, 3, 4, 5].map(function(option) {
            return Number((selectedAnswers.indexOf(option) >= 0) === (correctAnswersScore.indexOf(option) >= 0));
        });
    } else {
        itemScoresScore = [1, 2, 3, 4, 5].map(function(option) {
            return Number(selectedAnswers.indexOf(option) >= 0 && correctAnswersScore.indexOf(option) >= 0);
        });
    }
    var questionScore = itemScoresScore.reduce(function(total, itemScore) { return total + itemScore; }, 0);
    var fractionScore = questionScore / (answerMode === 'multiple' ? 5 : 1);
    psychoJS.experiment.addData('participant_answer', participantAnswerScore);
    psychoJS.experiment.addData('correct_answer', correct);
    psychoJS.experiment.addData('answer_mode', answerMode);
    psychoJS.experiment.addData('question_score', questionScore);
    psychoJS.experiment.addData('fraction_score', fractionScore);
    psychoJS.experiment.addData('is_correct', Number(questionScore === (answerMode === 'multiple' ? 5 : 1)));
    itemScoresScore.forEach(function(itemScore, index) {
        psychoJS.experiment.addData('option_' + (index + 1) + '_score', itemScore);
    });
    // the Routine "QuizB" was not non-slip safe, so reset the non-slip timer
    routineTimer.reset();
    
    // Routines running outside a loop should always advance the datafile row
    if (currentLoop === psychoJS.experiment) {
      psychoJS.experiment.nextEntry(snapshot);
    }
    return Scheduler.Event.NEXT;
  }
}


var QuizCMaxDurationReached;
var answerBoxes_C;
var QuizCMaxDuration;
var QuizCComponents;
function QuizCRoutineBegin(snapshot) {
  return async function () {
    TrialHandler.fromSnapshot(snapshot); // ensure that .thisN vals are up to date
    
    //--- Prepare to start Routine 'QuizC' ---
    t = 0;
    frameN = -1;
    continueRoutine = true; // until we're told otherwise
    // keep track of whether this Routine was forcibly ended
    routineForceEnded = false;
    QuizCClock.reset();
    routineTimer.reset();
    QuizCMaxDurationReached = false;
    // update component parameters for each repeat
    // Run 'Begin Routine' code from progress_QuizC
    psychoJS._progressStep = Math.min(psychoJS._progressStep + 1, psychoJS._progressTotal);
    const progressWidth = 1.8 * psychoJS._progressStep / psychoJS._progressTotal;
    psychoJS._progressBar.setSize([progressWidth, 0.025]);
    psychoJS._progressBar.setPos([-0.9 + progressWidth / 2, 0.94]);
    // Run 'Begin Routine' code from code_13
    questionTransitionOverlay = startQuestionTransition();
    if (selected_video !== "[Original]BCI.mp4" && selected_video !== "[Animated]BCI.mp4") {
        continueRoutine = false;
    }
    selectedAnswers = [];
    mouseWasPressed = false;
    answerBoxes_C = [boxA_3, boxB_3, boxC_3, boxD_3, boxE_C];
    for (var resetIndex_C = 0; resetIndex_C < answerBoxes_C.length; resetIndex_C++) {
        answerBoxes_C[resetIndex_C].fillColor = 'white';
    }
    boxE_C.fillColor = 'white';
    choiceE_C.setText(E);
    boxE_C.setAutoDraw(true);
    choiceE_C.setAutoDraw(true);
    nextQuizC.fillColor = 'white';
    nextQuizC.opacity = 0;
    // reset nextQuizC to account for continued clicks & clear times on/off
    nextQuizC.reset()
    questionCText.setText(question);
    choiceA_3.setText(A);
    choiceB_3.setText(B);
    choiceC_3.setText(C);
    choiceD_3.setText(D);
    // setup some python lists for storing info about the mouse_4
    mouse_4.clicked_name = [];
    gotValidClick = false; // until a click is received
    psychoJS.experiment.addData('QuizC.started', globalClock.getTime());
    QuizCMaxDuration = null
    // keep track of which components have finished
    QuizCComponents = [];
    QuizCComponents.push(nextQuizC);
    QuizCComponents.push(questionCText);
    QuizCComponents.push(boxA_3);
    QuizCComponents.push(choiceA_3);
    QuizCComponents.push(boxB_3);
    QuizCComponents.push(choiceB_3);
    QuizCComponents.push(boxC_3);
    QuizCComponents.push(choiceC_3);
    QuizCComponents.push(boxD_3);
    QuizCComponents.push(choiceD_3);
    QuizCComponents.push(mouse_4);
    
    for (const thisComponent of QuizCComponents)
      if ('status' in thisComponent)
        thisComponent.status = PsychoJS.Status.NOT_STARTED;
    return Scheduler.Event.NEXT;
  }
}


function QuizCRoutineEachFrame() {
  return async function () {
    //--- Loop for each frame of Routine 'QuizC' ---
    // get current time
    t = QuizCClock.getTime();
    frameN = frameN + 1;// number of completed frames (so 0 is the first frame)
    questionTransitionOverlay = updateQuestionTransition(questionTransitionOverlay, t);
    // update/draw components on each frame
    // Run 'Each Frame' code from code_13
    var buttons_C = mouse_4.getPressed();
    var mouseDown_C = buttons_C[0];
    if (mouseDown_C && !mouseWasPressed) {
        for (var optionIndex_C = 0; optionIndex_C < answerBoxes_C.length; optionIndex_C++) {
            var answerNumber_C = optionIndex_C + 1;
            if (mouse_4.isPressedIn(answerBoxes_C[optionIndex_C])) {
                if (answerMode === 'multiple') {
                    var selectedIndex_C = selectedAnswers.indexOf(answerNumber_C);
                    if (selectedIndex_C >= 0) {
                        selectedAnswers.splice(selectedIndex_C, 1);
                    } else {
                        selectedAnswers.push(answerNumber_C);
                    }
                } else {
                    selectedAnswers = [answerNumber_C];
                }
                break;
            }
        }
        if (mouse_4.isPressedIn(nextQuizC) && selectedAnswers.length > 0) {
            continueRoutine = false;
        }
    }
    for (var fillIndex_C = 0; fillIndex_C < answerBoxes_C.length; fillIndex_C++) {
        var fillNumber_C = fillIndex_C + 1;
        answerBoxes_C[fillIndex_C].fillColor = (selectedAnswers.indexOf(fillNumber_C) >= 0) ? 'lightblue' : (answerBoxes_C[fillIndex_C].contains(mouse_4) ? 'lightgray' : 'white');
    }
    mouseWasPressed = mouseDown_C;
    nextQuizC.opacity = (selectedAnswers.length === 0) ? 0 : 1.0;
    // Run 'Each Frame' code from cq_3
    /* Syntax Error: Fix Python code */
    
    // *nextQuizC* updates
    if (((selectedAnswers.length > 0)) && nextQuizC.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      nextQuizC.tStart = t;  // (not accounting for frame time here)
      nextQuizC.frameNStart = frameN;  // exact frame index
      
      nextQuizC.setAutoDraw(true);
    }
    
    
    // if nextQuizC is active this frame...
    if (nextQuizC.status === PsychoJS.Status.STARTED) {
    }
    
    if (nextQuizC.status === PsychoJS.Status.STARTED) {
      // check whether nextQuizC has been pressed
      if (nextQuizC.isClicked) {
        if (!nextQuizC.wasClicked) {
          // store time of first click
          nextQuizC.timesOn.push(nextQuizC.clock.getTime());
          // store time clicked until
          nextQuizC.timesOff.push(nextQuizC.clock.getTime());
        } else {
          // update time clicked until;
          nextQuizC.timesOff[nextQuizC.timesOff.length - 1] = nextQuizC.clock.getTime();
        }
        if (!nextQuizC.wasClicked) {
          
        }
        // if nextQuizC is still clicked next frame, it is not a new click
        nextQuizC.wasClicked = true;
      } else {
        // if nextQuizC is clicked next frame, it is a new click
        nextQuizC.wasClicked = false;
      }
    } else {
      // keep clock at 0 if nextQuizC hasn't started / has finished
      nextQuizC.clock.reset();
      // if nextQuizC is clicked next frame, it is a new click
      nextQuizC.wasClicked = false;
    }
    
    // *questionCText* updates
    if (t >= 0.0 && questionCText.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      questionCText.tStart = t;  // (not accounting for frame time here)
      questionCText.frameNStart = frameN;  // exact frame index
      
      questionCText.setAutoDraw(true);
    }
    
    
    // if questionCText is active this frame...
    if (questionCText.status === PsychoJS.Status.STARTED) {
    }
    
    
    // *boxA_3* updates
    if (t >= 0.0 && boxA_3.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      boxA_3.tStart = t;  // (not accounting for frame time here)
      boxA_3.frameNStart = frameN;  // exact frame index
      
      boxA_3.setAutoDraw(true);
    }
    
    
    // if boxA_3 is active this frame...
    if (boxA_3.status === PsychoJS.Status.STARTED) {
    }
    
    
    // *choiceA_3* updates
    if (t >= 0.0 && choiceA_3.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      choiceA_3.tStart = t;  // (not accounting for frame time here)
      choiceA_3.frameNStart = frameN;  // exact frame index
      
      choiceA_3.setAutoDraw(true);
    }
    
    
    // if choiceA_3 is active this frame...
    if (choiceA_3.status === PsychoJS.Status.STARTED) {
    }
    
    
    // *boxB_3* updates
    if (t >= 0.0 && boxB_3.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      boxB_3.tStart = t;  // (not accounting for frame time here)
      boxB_3.frameNStart = frameN;  // exact frame index
      
      boxB_3.setAutoDraw(true);
    }
    
    
    // if boxB_3 is active this frame...
    if (boxB_3.status === PsychoJS.Status.STARTED) {
    }
    
    
    // *choiceB_3* updates
    if (t >= 0.0 && choiceB_3.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      choiceB_3.tStart = t;  // (not accounting for frame time here)
      choiceB_3.frameNStart = frameN;  // exact frame index
      
      choiceB_3.setAutoDraw(true);
    }
    
    
    // if choiceB_3 is active this frame...
    if (choiceB_3.status === PsychoJS.Status.STARTED) {
    }
    
    
    // *boxC_3* updates
    if (t >= 0.0 && boxC_3.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      boxC_3.tStart = t;  // (not accounting for frame time here)
      boxC_3.frameNStart = frameN;  // exact frame index
      
      boxC_3.setAutoDraw(true);
    }
    
    
    // if boxC_3 is active this frame...
    if (boxC_3.status === PsychoJS.Status.STARTED) {
    }
    
    
    // *choiceC_3* updates
    if (t >= 0.0 && choiceC_3.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      choiceC_3.tStart = t;  // (not accounting for frame time here)
      choiceC_3.frameNStart = frameN;  // exact frame index
      
      choiceC_3.setAutoDraw(true);
    }
    
    
    // if choiceC_3 is active this frame...
    if (choiceC_3.status === PsychoJS.Status.STARTED) {
    }
    
    
    // *boxD_3* updates
    if (t >= 0.0 && boxD_3.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      boxD_3.tStart = t;  // (not accounting for frame time here)
      boxD_3.frameNStart = frameN;  // exact frame index
      
      boxD_3.setAutoDraw(true);
    }
    
    
    // if boxD_3 is active this frame...
    if (boxD_3.status === PsychoJS.Status.STARTED) {
    }
    
    
    // *choiceD_3* updates
    if (t >= 0.0 && choiceD_3.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      choiceD_3.tStart = t;  // (not accounting for frame time here)
      choiceD_3.frameNStart = frameN;  // exact frame index
      
      choiceD_3.setAutoDraw(true);
    }
    
    
    // if choiceD_3 is active this frame...
    if (choiceD_3.status === PsychoJS.Status.STARTED) {
    }
    
    // check if the Routine should terminate
    if (!continueRoutine) {  // a component has requested a forced-end of Routine
      routineForceEnded = true;
      return Scheduler.Event.NEXT;
    }
    
    continueRoutine = false;  // reverts to True if at least one component still running
    for (const thisComponent of QuizCComponents)
      if ('status' in thisComponent && thisComponent.status !== PsychoJS.Status.FINISHED) {
        continueRoutine = true;
        break;
      }
    
    // refresh the screen if continuing
    if (continueRoutine) {
      return Scheduler.Event.FLIP_REPEAT;
    } else {
      return Scheduler.Event.NEXT;
    }
  };
}


function QuizCRoutineEnd(snapshot) {
  return async function () {
    //--- Ending Routine 'QuizC' ---
    for (const thisComponent of QuizCComponents) {
      if (typeof thisComponent.setAutoDraw === 'function') {
        thisComponent.setAutoDraw(false);
      }
    }
    psychoJS.experiment.addData('QuizC.stopped', globalClock.getTime());
    // Run 'End Routine' code from code_13
    boxE_C.setAutoDraw(false);
    choiceE_C.setAutoDraw(false);
    psychoJS.experiment.addData('nextQuizC.numClicks', nextQuizC.numClicks);
    psychoJS.experiment.addData('nextQuizC.timesOn', nextQuizC.timesOn);
    psychoJS.experiment.addData('nextQuizC.timesOff', nextQuizC.timesOff);
    // store data for psychoJS.experiment (ExperimentHandler)
    _mouseXYs = mouse_4.getPos();
    _mouseButtons = mouse_4.getPressed();
    psychoJS.experiment.addData('mouse_4.x', _mouseXYs[0]);
    psychoJS.experiment.addData('mouse_4.y', _mouseXYs[1]);
    psychoJS.experiment.addData('mouse_4.leftButton', _mouseButtons[0]);
    psychoJS.experiment.addData('mouse_4.midButton', _mouseButtons[1]);
    psychoJS.experiment.addData('mouse_4.rightButton', _mouseButtons[2]);
    if (mouse_4.clicked_name.length > 0) {
      psychoJS.experiment.addData('mouse_4.clicked_name', mouse_4.clicked_name[0]);}
    // Run 'End Routine' code from recordC
    var correctAnswersScore = String(correct).split(',').map(function(option) { return Number.parseInt(option.trim(), 10); });
    var participantAnswerScore = selectedAnswers.length ? selectedAnswers.slice().sort(function(a, b) { return a - b; }).join(',') : 'No answer';
    var itemScoresScore;
    if (answerMode === 'multiple') {
        itemScoresScore = [1, 2, 3, 4, 5].map(function(option) {
            return Number((selectedAnswers.indexOf(option) >= 0) === (correctAnswersScore.indexOf(option) >= 0));
        });
    } else {
        itemScoresScore = [1, 2, 3, 4, 5].map(function(option) {
            return Number(selectedAnswers.indexOf(option) >= 0 && correctAnswersScore.indexOf(option) >= 0);
        });
    }
    var questionScore = itemScoresScore.reduce(function(total, itemScore) { return total + itemScore; }, 0);
    var fractionScore = questionScore / (answerMode === 'multiple' ? 5 : 1);
    psychoJS.experiment.addData('participant_answer', participantAnswerScore);
    psychoJS.experiment.addData('correct_answer', correct);
    psychoJS.experiment.addData('answer_mode', answerMode);
    psychoJS.experiment.addData('question_score', questionScore);
    psychoJS.experiment.addData('fraction_score', fractionScore);
    psychoJS.experiment.addData('is_correct', Number(questionScore === (answerMode === 'multiple' ? 5 : 1)));
    itemScoresScore.forEach(function(itemScore, index) {
        psychoJS.experiment.addData('option_' + (index + 1) + '_score', itemScore);
    });
    // the Routine "QuizC" was not non-slip safe, so reset the non-slip timer
    routineTimer.reset();
    
    // Routines running outside a loop should always advance the datafile row
    if (currentLoop === psychoJS.experiment) {
      psychoJS.experiment.nextEntry(snapshot);
    }
    return Scheduler.Event.NEXT;
  }
}


var instructionLikertMaxDurationReached;
var instructionLikertMaxDuration;
var instructionLikertComponents;
function instructionLikertRoutineBegin(snapshot) {
  return async function () {
    TrialHandler.fromSnapshot(snapshot); // ensure that .thisN vals are up to date
    
    //--- Prepare to start Routine 'instructionLikert' ---
    t = 0;
    frameN = -1;
    continueRoutine = true; // until we're told otherwise
    // keep track of whether this Routine was forcibly ended
    routineForceEnded = false;
    instructionLikertClock.reset();
    routineTimer.reset();
    instructionLikertMaxDurationReached = false;
    // update component parameters for each repeat
    // reset next_lr to account for continued clicks & clear times on/off
    next_lr.reset()
    // Run 'Begin Routine' code from progress_lr
    psychoJS._progressStep = Math.min(psychoJS._progressStep + 1, psychoJS._progressTotal);
    const progressWidth = 1.8 * psychoJS._progressStep / psychoJS._progressTotal;
    psychoJS._progressBar.setSize([progressWidth, 0.025]);
    psychoJS._progressBar.setPos([-0.9 + progressWidth / 2, 0.94]);
    psychoJS.experiment.addData('instructionLikert.started', globalClock.getTime());
    instructionLikertMaxDuration = null
    // keep track of which components have finished
    instructionLikertComponents = [];
    instructionLikertComponents.push(lr_text);
    instructionLikertComponents.push(next_lr);
    
    for (const thisComponent of instructionLikertComponents)
      if ('status' in thisComponent)
        thisComponent.status = PsychoJS.Status.NOT_STARTED;
    return Scheduler.Event.NEXT;
  }
}


function instructionLikertRoutineEachFrame() {
  return async function () {
    //--- Loop for each frame of Routine 'instructionLikert' ---
    // get current time
    t = instructionLikertClock.getTime();
    frameN = frameN + 1;// number of completed frames (so 0 is the first frame)
    // update/draw components on each frame
    
    // *lr_text* updates
    if (t >= 0.0 && lr_text.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      lr_text.tStart = t;  // (not accounting for frame time here)
      lr_text.frameNStart = frameN;  // exact frame index
      
      lr_text.setAutoDraw(true);
    }
    
    
    // if lr_text is active this frame...
    if (lr_text.status === PsychoJS.Status.STARTED) {
    }
    
    
    // *next_lr* updates
    if (t >= 0 && next_lr.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      next_lr.tStart = t;  // (not accounting for frame time here)
      next_lr.frameNStart = frameN;  // exact frame index
      
      next_lr.setAutoDraw(true);
    }
    
    
    // if next_lr is active this frame...
    if (next_lr.status === PsychoJS.Status.STARTED) {
    }
    
    if (next_lr.status === PsychoJS.Status.STARTED) {
      // check whether next_lr has been pressed
      if (next_lr.isClicked) {
        if (!next_lr.wasClicked) {
          // store time of first click
          next_lr.timesOn.push(next_lr.clock.getTime());
          // store time clicked until
          next_lr.timesOff.push(next_lr.clock.getTime());
        } else {
          // update time clicked until;
          next_lr.timesOff[next_lr.timesOff.length - 1] = next_lr.clock.getTime();
        }
        if (!next_lr.wasClicked) {
          // end routine when next_lr is clicked
          continueRoutine = false;
          
        }
        // if next_lr is still clicked next frame, it is not a new click
        next_lr.wasClicked = true;
      } else {
        // if next_lr is clicked next frame, it is a new click
        next_lr.wasClicked = false;
      }
    } else {
      // keep clock at 0 if next_lr hasn't started / has finished
      next_lr.clock.reset();
      // if next_lr is clicked next frame, it is a new click
      next_lr.wasClicked = false;
    }
    // Run 'Each Frame' code from cq_lr
    /* Syntax Error: Fix Python code */
    // check if the Routine should terminate
    if (!continueRoutine) {  // a component has requested a forced-end of Routine
      routineForceEnded = true;
      return Scheduler.Event.NEXT;
    }
    
    continueRoutine = false;  // reverts to True if at least one component still running
    for (const thisComponent of instructionLikertComponents)
      if ('status' in thisComponent && thisComponent.status !== PsychoJS.Status.FINISHED) {
        continueRoutine = true;
        break;
      }
    
    // refresh the screen if continuing
    if (continueRoutine) {
      return Scheduler.Event.FLIP_REPEAT;
    } else {
      return Scheduler.Event.NEXT;
    }
  };
}


function instructionLikertRoutineEnd(snapshot) {
  return async function () {
    //--- Ending Routine 'instructionLikert' ---
    for (const thisComponent of instructionLikertComponents) {
      if (typeof thisComponent.setAutoDraw === 'function') {
        thisComponent.setAutoDraw(false);
      }
    }
    psychoJS.experiment.addData('instructionLikert.stopped', globalClock.getTime());
    psychoJS.experiment.addData('next_lr.numClicks', next_lr.numClicks);
    psychoJS.experiment.addData('next_lr.timesOn', next_lr.timesOn);
    psychoJS.experiment.addData('next_lr.timesOff', next_lr.timesOff);
    // the Routine "instructionLikert" was not non-slip safe, so reset the non-slip timer
    routineTimer.reset();
    
    // Routines running outside a loop should always advance the datafile row
    if (currentLoop === psychoJS.experiment) {
      psychoJS.experiment.nextEntry(snapshot);
    }
    return Scheduler.Event.NEXT;
  }
}


var likertMaxDurationReached;
var likertMaxDuration;
var likertComponents;
function likertRoutineBegin(snapshot) {
  return async function () {
    TrialHandler.fromSnapshot(snapshot); // ensure that .thisN vals are up to date
    
    //--- Prepare to start Routine 'likert' ---
    t = 0;
    frameN = -1;
    continueRoutine = true; // until we're told otherwise
    // keep track of whether this Routine was forcibly ended
    routineForceEnded = false;
    likertClock.reset();
    routineTimer.reset();
    likertMaxDurationReached = false;
    // update component parameters for each repeat
    // Run 'Begin Routine' code from progress_likert
    psychoJS._progressStep = Math.min(psychoJS._progressStep + 1, psychoJS._progressTotal);
    const progressWidth = 1.8 * psychoJS._progressStep / psychoJS._progressTotal;
    psychoJS._progressBar.setSize([progressWidth, 0.025]);
    psychoJS._progressBar.setPos([-0.9 + progressWidth / 2, 0.94]);
    likertText.setText(itemText);
    likert_slider.reset()
    // reset nextButton to account for continued clicks & clear times on/off
    nextButton.reset()
    // Run 'Begin Routine' code from code_7
    questionTransitionOverlay = startQuestionTransition();
    likert_slider.fillColor = new util.Color([0.6549, 0.6549, 0.6549]);
    instruction_slider.setAutoDraw(true);
    psychoJS.experiment.addData('likert.started', globalClock.getTime());
    likertMaxDuration = null
    // keep track of which components have finished
    likertComponents = [];
    likertComponents.push(likertText);
    likertComponents.push(likert_slider);
    likertComponents.push(nextButton);
    likertComponents.push(instruction_slider);
    
    for (const thisComponent of likertComponents)
      if ('status' in thisComponent)
        thisComponent.status = PsychoJS.Status.NOT_STARTED;
    return Scheduler.Event.NEXT;
  }
}


function likertRoutineEachFrame() {
  return async function () {
    //--- Loop for each frame of Routine 'likert' ---
    // get current time
    t = likertClock.getTime();
    frameN = frameN + 1;// number of completed frames (so 0 is the first frame)
    questionTransitionOverlay = updateQuestionTransition(questionTransitionOverlay, t);
    // update/draw components on each frame
    
    // *likertText* updates
    if (t >= 0.0 && likertText.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      likertText.tStart = t;  // (not accounting for frame time here)
      likertText.frameNStart = frameN;  // exact frame index
      
      likertText.setAutoDraw(true);
    }
    
    
    // if likertText is active this frame...
    if (likertText.status === PsychoJS.Status.STARTED) {
    }
    
    
    // *likert_slider* updates
    if (t >= 0.0 && likert_slider.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      likert_slider.tStart = t;  // (not accounting for frame time here)
      likert_slider.frameNStart = frameN;  // exact frame index
      
      likert_slider.setAutoDraw(true);
    }
    
    
    // if likert_slider is active this frame...
    if (likert_slider.status === PsychoJS.Status.STARTED) {
    }
    
    
    // *nextButton* updates
    if (((likert_slider.getRT() !== null)) && nextButton.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      nextButton.tStart = t;  // (not accounting for frame time here)
      nextButton.frameNStart = frameN;  // exact frame index
      
      nextButton.setAutoDraw(true);
    }
    
    
    // if nextButton is active this frame...
    if (nextButton.status === PsychoJS.Status.STARTED) {
    }
    
    if (nextButton.status === PsychoJS.Status.STARTED) {
      // check whether nextButton has been pressed
      if (nextButton.isClicked && questionTransitionOverlay === null) {
        if (!nextButton.wasClicked) {
          // store time of first click
          nextButton.timesOn.push(nextButton.clock.getTime());
          // store time clicked until
          nextButton.timesOff.push(nextButton.clock.getTime());
        } else {
          // update time clicked until;
          nextButton.timesOff[nextButton.timesOff.length - 1] = nextButton.clock.getTime();
        }
        if (!nextButton.wasClicked) {
          // end routine when nextButton is clicked
          await captureQuestionTransition();
          continueRoutine = false;
          
        }
        // if nextButton is still clicked next frame, it is not a new click
        nextButton.wasClicked = true;
      } else {
        // if nextButton is clicked next frame, it is a new click
        nextButton.wasClicked = false;
      }
    } else {
      // keep clock at 0 if nextButton hasn't started / has finished
      nextButton.clock.reset();
      // if nextButton is clicked next frame, it is a new click
      nextButton.wasClicked = false;
    }
    // Run 'Each Frame' code from code_7
    nextButton.opacity = ((likert_slider.getRT() == null) ? 0 : 1.0);
    likert_slider.fillColor = new util.Color((likert_slider.getRT() == null) ? [0.6549, 0.6549, 0.6549] : [0.3569, 0.6941, 0.8039]);
    instruction_slider.setAutoDraw(likert_slider.getRT() == null);
    if (nextButton.isClicked && (likert_slider.getRT() == null)) {
        continueRoutine = true;
    }
    
    // *instruction_slider* updates
    if (t >= 0.0 && instruction_slider.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      instruction_slider.tStart = t;  // (not accounting for frame time here)
      instruction_slider.frameNStart = frameN;  // exact frame index
      
      instruction_slider.setAutoDraw(true);
    }
    
    
    // if instruction_slider is active this frame...
    if (instruction_slider.status === PsychoJS.Status.STARTED) {
    }
    
    // check if the Routine should terminate
    if (!continueRoutine) {  // a component has requested a forced-end of Routine
      routineForceEnded = true;
      return Scheduler.Event.NEXT;
    }
    
    continueRoutine = false;  // reverts to True if at least one component still running
    for (const thisComponent of likertComponents)
      if ('status' in thisComponent && thisComponent.status !== PsychoJS.Status.FINISHED) {
        continueRoutine = true;
        break;
      }
    
    // refresh the screen if continuing
    if (continueRoutine) {
      return Scheduler.Event.FLIP_REPEAT;
    } else {
      return Scheduler.Event.NEXT;
    }
  };
}


function likertRoutineEnd(snapshot) {
  return async function () {
    //--- Ending Routine 'likert' ---
    for (const thisComponent of likertComponents) {
      if (typeof thisComponent.setAutoDraw === 'function') {
        thisComponent.setAutoDraw(false);
      }
    }
    psychoJS.experiment.addData('likert.stopped', globalClock.getTime());
    psychoJS.experiment.addData('likert_slider.response', likert_slider.getRating());
    psychoJS.experiment.addData('nextButton.numClicks', nextButton.numClicks);
    psychoJS.experiment.addData('nextButton.timesOn', nextButton.timesOn);
    psychoJS.experiment.addData('nextButton.timesOff', nextButton.timesOff);
    // the Routine "likert" was not non-slip safe, so reset the non-slip timer
    routineTimer.reset();
    
    // Routines running outside a loop should always advance the datafile row
    if (currentLoop === psychoJS.experiment) {
      psychoJS.experiment.nextEntry(snapshot);
    }
    return Scheduler.Event.NEXT;
  }
}


var demographicQuizMaxDurationReached;
var demographicQuizMaxDuration;
var demographicQuizComponents;
function demographicQuizRoutineBegin(snapshot) {
  return async function () {
    TrialHandler.fromSnapshot(snapshot); // ensure that .thisN vals are up to date
    
    //--- Prepare to start Routine 'demographicQuiz' ---
    t = 0;
    frameN = -1;
    continueRoutine = true; // until we're told otherwise
    // keep track of whether this Routine was forcibly ended
    routineForceEnded = false;
    demographicQuizClock.reset();
    routineTimer.reset();
    demographicQuizMaxDurationReached = false;
    // update component parameters for each repeat
    // Run 'Begin Routine' code from progress_demographicQuiz
    psychoJS._progressStep = Math.min(psychoJS._progressStep + 1, psychoJS._progressTotal);
    const progressWidth = 1.8 * psychoJS._progressStep / psychoJS._progressTotal;
    psychoJS._progressBar.setSize([progressWidth, 0.025]);
    psychoJS._progressBar.setPos([-0.9 + progressWidth / 2, 0.94]);
    // Run 'Begin Routine' code from code_14
    selectedAnswer = null;
    questionTransitionOverlay = startQuestionTransition();
    mouseWasPressed = false;
    box1.fillColor = "white";
    box2.fillColor = "white";
    box3.fillColor = "white";
    box4.fillColor = "white";
    nextDemo.fillColor = "white";
    nextDemo.opacity = 0;
    
    // reset nextDemo to account for continued clicks & clear times on/off
    nextDemo.reset()
    questionDemo.setText(question);
    choiceA_demo.setText(A);
    choiceB_demo.setText(B);
    choiceC_demo.setText(C);
    choiceD_demo.setText(D);
    // setup some python lists for storing info about the mouse_5
    mouse_5.clicked_name = [];
    gotValidClick = false; // until a click is received
    psychoJS.experiment.addData('demographicQuiz.started', globalClock.getTime());
    demographicQuizMaxDuration = null
    // keep track of which components have finished
    demographicQuizComponents = [];
    demographicQuizComponents.push(nextDemo);
    demographicQuizComponents.push(questionDemo);
    demographicQuizComponents.push(box1);
    demographicQuizComponents.push(choiceA_demo);
    demographicQuizComponents.push(box2);
    demographicQuizComponents.push(choiceB_demo);
    demographicQuizComponents.push(box3);
    demographicQuizComponents.push(choiceC_demo);
    demographicQuizComponents.push(box4);
    demographicQuizComponents.push(choiceD_demo);
    demographicQuizComponents.push(mouse_5);
    
    for (const thisComponent of demographicQuizComponents)
      if ('status' in thisComponent)
        thisComponent.status = PsychoJS.Status.NOT_STARTED;
    return Scheduler.Event.NEXT;
  }
}


function demographicQuizRoutineEachFrame() {
  return async function () {
    //--- Loop for each frame of Routine 'demographicQuiz' ---
    // get current time
    t = demographicQuizClock.getTime();
    frameN = frameN + 1;// number of completed frames (so 0 is the first frame)
    questionTransitionOverlay = updateQuestionTransition(questionTransitionOverlay, t);
    // update/draw components on each frame
    // Run 'Each Frame' code from code_14
    buttons = mouse_5.getPressed();
    mouseDown = buttons[0];
    if ((mouseDown && (! mouseWasPressed) && questionTransitionOverlay === null)) {
        if (mouse_5.isPressedIn(box1)) {
            selectedAnswer = "A";
        } else {
            if (mouse_5.isPressedIn(box2)) {
                selectedAnswer = "B";
            } else {
                if (mouse_5.isPressedIn(box3)) {
                    selectedAnswer = "C";
                } else {
                    if (mouse_5.isPressedIn(box4)) {
                        selectedAnswer = "D";
                    }
                }
            }
        }
        box1.fillColor = "white";
        box2.fillColor = "white";
        box3.fillColor = "white";
        box4.fillColor = "white";
        if ((selectedAnswer === "A")) {
            box1.fillColor = "lightblue";
        } else {
            if ((selectedAnswer === "B")) {
                box2.fillColor = "lightblue";
            } else {
                if ((selectedAnswer === "C")) {
                    box3.fillColor = "lightblue";
                } else {
                    if ((selectedAnswer === "D")) {
                        box4.fillColor = "lightblue";
                    }
                }
            }
        }
        if (mouse_5.isPressedIn(nextDemo)) {
            if ((selectedAnswer !== null)) {
                if (trials_4.thisN + 1 < trials_4.nTotal) await captureQuestionTransition();
                continueRoutine = false;
            }
        }
    }
    box1.fillColor = ((selectedAnswer === 'A') || box1.contains(mouse_5)) ? 'lightblue' : 'white';
    box2.fillColor = ((selectedAnswer === 'B') || box2.contains(mouse_5)) ? 'lightblue' : 'white';
    box3.fillColor = ((selectedAnswer === 'C') || box3.contains(mouse_5)) ? 'lightblue' : 'white';
    box4.fillColor = ((selectedAnswer === 'D') || box4.contains(mouse_5)) ? 'lightblue' : 'white';
    mouseWasPressed = mouseDown;
    nextDemo.opacity = ((selectedAnswer === null) ? 0 : 1.0);
    
    // Run 'Each Frame' code from cq5
    /* Syntax Error: Fix Python code */
    
    // *nextDemo* updates
    if (((selectedAnswer !== null)) && nextDemo.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      nextDemo.tStart = t;  // (not accounting for frame time here)
      nextDemo.frameNStart = frameN;  // exact frame index
      
      nextDemo.setAutoDraw(true);
    }
    
    
    // if nextDemo is active this frame...
    if (nextDemo.status === PsychoJS.Status.STARTED) {
    }
    
    if (nextDemo.status === PsychoJS.Status.STARTED) {
      // check whether nextDemo has been pressed
      if (nextDemo.isClicked) {
        if (!nextDemo.wasClicked) {
          // store time of first click
          nextDemo.timesOn.push(nextDemo.clock.getTime());
          // store time clicked until
          nextDemo.timesOff.push(nextDemo.clock.getTime());
        } else {
          // update time clicked until;
          nextDemo.timesOff[nextDemo.timesOff.length - 1] = nextDemo.clock.getTime();
        }
        if (!nextDemo.wasClicked) {
          
        }
        // if nextDemo is still clicked next frame, it is not a new click
        nextDemo.wasClicked = true;
      } else {
        // if nextDemo is clicked next frame, it is a new click
        nextDemo.wasClicked = false;
      }
    } else {
      // keep clock at 0 if nextDemo hasn't started / has finished
      nextDemo.clock.reset();
      // if nextDemo is clicked next frame, it is a new click
      nextDemo.wasClicked = false;
    }
    
    // *questionDemo* updates
    if (t >= 0.0 && questionDemo.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      questionDemo.tStart = t;  // (not accounting for frame time here)
      questionDemo.frameNStart = frameN;  // exact frame index
      
      questionDemo.setAutoDraw(true);
    }
    
    
    // if questionDemo is active this frame...
    if (questionDemo.status === PsychoJS.Status.STARTED) {
    }
    
    
    // *box1* updates
    if (t >= 0.0 && box1.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      box1.tStart = t;  // (not accounting for frame time here)
      box1.frameNStart = frameN;  // exact frame index
      
      box1.setAutoDraw(true);
    }
    
    
    // if box1 is active this frame...
    if (box1.status === PsychoJS.Status.STARTED) {
    }
    
    
    // *choiceA_demo* updates
    if (t >= 0.0 && choiceA_demo.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      choiceA_demo.tStart = t;  // (not accounting for frame time here)
      choiceA_demo.frameNStart = frameN;  // exact frame index
      
      choiceA_demo.setAutoDraw(true);
    }
    
    
    // if choiceA_demo is active this frame...
    if (choiceA_demo.status === PsychoJS.Status.STARTED) {
    }
    
    
    // *box2* updates
    if (t >= 0.0 && box2.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      box2.tStart = t;  // (not accounting for frame time here)
      box2.frameNStart = frameN;  // exact frame index
      
      box2.setAutoDraw(true);
    }
    
    
    // if box2 is active this frame...
    if (box2.status === PsychoJS.Status.STARTED) {
    }
    
    
    // *choiceB_demo* updates
    if (t >= 0.0 && choiceB_demo.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      choiceB_demo.tStart = t;  // (not accounting for frame time here)
      choiceB_demo.frameNStart = frameN;  // exact frame index
      
      choiceB_demo.setAutoDraw(true);
    }
    
    
    // if choiceB_demo is active this frame...
    if (choiceB_demo.status === PsychoJS.Status.STARTED) {
    }
    
    
    // *box3* updates
    if (t >= 0.0 && box3.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      box3.tStart = t;  // (not accounting for frame time here)
      box3.frameNStart = frameN;  // exact frame index
      
      box3.setAutoDraw(true);
    }
    
    
    // if box3 is active this frame...
    if (box3.status === PsychoJS.Status.STARTED) {
    }
    
    
    // *choiceC_demo* updates
    if (t >= 0.0 && choiceC_demo.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      choiceC_demo.tStart = t;  // (not accounting for frame time here)
      choiceC_demo.frameNStart = frameN;  // exact frame index
      
      choiceC_demo.setAutoDraw(true);
    }
    
    
    // if choiceC_demo is active this frame...
    if (choiceC_demo.status === PsychoJS.Status.STARTED) {
    }
    
    
    // *box4* updates
    if (t >= 0.0 && box4.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      box4.tStart = t;  // (not accounting for frame time here)
      box4.frameNStart = frameN;  // exact frame index
      
      box4.setAutoDraw(true);
    }
    
    
    // if box4 is active this frame...
    if (box4.status === PsychoJS.Status.STARTED) {
    }
    
    
    // *choiceD_demo* updates
    if (t >= 0.0 && choiceD_demo.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      choiceD_demo.tStart = t;  // (not accounting for frame time here)
      choiceD_demo.frameNStart = frameN;  // exact frame index
      
      choiceD_demo.setAutoDraw(true);
    }
    
    
    // if choiceD_demo is active this frame...
    if (choiceD_demo.status === PsychoJS.Status.STARTED) {
    }
    
    // check if the Routine should terminate
    if (!continueRoutine) {  // a component has requested a forced-end of Routine
      routineForceEnded = true;
      return Scheduler.Event.NEXT;
    }
    
    continueRoutine = false;  // reverts to True if at least one component still running
    for (const thisComponent of demographicQuizComponents)
      if ('status' in thisComponent && thisComponent.status !== PsychoJS.Status.FINISHED) {
        continueRoutine = true;
        break;
      }
    
    // refresh the screen if continuing
    if (continueRoutine) {
      return Scheduler.Event.FLIP_REPEAT;
    } else {
      return Scheduler.Event.NEXT;
    }
  };
}


function demographicQuizRoutineEnd(snapshot) {
  return async function () {
    //--- Ending Routine 'demographicQuiz' ---
    for (const thisComponent of demographicQuizComponents) {
      if (typeof thisComponent.setAutoDraw === 'function') {
        thisComponent.setAutoDraw(false);
      }
    }
    psychoJS.experiment.addData('demographicQuiz.stopped', globalClock.getTime());
    // Run 'End Routine' code from demo_record
    if ((selectedAnswer === null)) {
        participant_answer = "No answer";
    } else {
        participant_answer = selectedAnswer;
    }
    psychoJS.experiment.addData("participant_answer", participant_answer);
    
    psychoJS.experiment.addData('nextDemo.numClicks', nextDemo.numClicks);
    psychoJS.experiment.addData('nextDemo.timesOn', nextDemo.timesOn);
    psychoJS.experiment.addData('nextDemo.timesOff', nextDemo.timesOff);
    // store data for psychoJS.experiment (ExperimentHandler)
    _mouseXYs = mouse_5.getPos();
    _mouseButtons = mouse_5.getPressed();
    psychoJS.experiment.addData('mouse_5.x', _mouseXYs[0]);
    psychoJS.experiment.addData('mouse_5.y', _mouseXYs[1]);
    psychoJS.experiment.addData('mouse_5.leftButton', _mouseButtons[0]);
    psychoJS.experiment.addData('mouse_5.midButton', _mouseButtons[1]);
    psychoJS.experiment.addData('mouse_5.rightButton', _mouseButtons[2]);
    if (mouse_5.clicked_name.length > 0) {
      psychoJS.experiment.addData('mouse_5.clicked_name', mouse_5.clicked_name[0]);}
    // the Routine "demographicQuiz" was not non-slip safe, so reset the non-slip timer
    routineTimer.reset();
    
    // Routines running outside a loop should always advance the datafile row
    if (currentLoop === psychoJS.experiment) {
      psychoJS.experiment.nextEntry(snapshot);
    }
    return Scheduler.Event.NEXT;
  }
}


var endMaxDurationReached;
var endMaxDuration;
var endComponents;
function endRoutineBegin(snapshot) {
  return async function () {
    TrialHandler.fromSnapshot(snapshot); // ensure that .thisN vals are up to date
    
    //--- Prepare to start Routine 'end' ---
    t = 0;
    frameN = -1;
    continueRoutine = true; // until we're told otherwise
    // keep track of whether this Routine was forcibly ended
    routineForceEnded = false;
    endClock.reset();
    routineTimer.reset();
    endMaxDurationReached = false;
    // update component parameters for each repeat
    // Run 'Begin Routine' code from progress_end
    psychoJS._progressStep = psychoJS._progressTotal;
    const progressWidth = 1.8 * psychoJS._progressStep / psychoJS._progressTotal;
    psychoJS._progressBar.setSize([progressWidth, 0.025]);
    psychoJS._progressBar.setPos([-0.9 + progressWidth / 2, 0.94]);
    psychoJS.experiment.addData('end.started', globalClock.getTime());
    endMaxDuration = null
    // keep track of which components have finished
    endComponents = [];
    endComponents.push(ending_text);
    
    for (const thisComponent of endComponents)
      if ('status' in thisComponent)
        thisComponent.status = PsychoJS.Status.NOT_STARTED;
    return Scheduler.Event.NEXT;
  }
}


function endRoutineEachFrame() {
  return async function () {
    //--- Loop for each frame of Routine 'end' ---
    // get current time
    t = endClock.getTime();
    frameN = frameN + 1;// number of completed frames (so 0 is the first frame)
    // update/draw components on each frame
    
    // *ending_text* updates
    if (t >= 0.0 && ending_text.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      ending_text.tStart = t;  // (not accounting for frame time here)
      ending_text.frameNStart = frameN;  // exact frame index
      
      ending_text.setAutoDraw(true);
    }
    
    
    // if ending_text is active this frame...
    if (ending_text.status === PsychoJS.Status.STARTED) {
    }
    
    // Run 'Each Frame' code from code_8
    /* Syntax Error: Fix Python code */
    // check if the Routine should terminate
    if (!continueRoutine) {  // a component has requested a forced-end of Routine
      routineForceEnded = true;
      return Scheduler.Event.NEXT;
    }
    
    continueRoutine = false;  // reverts to True if at least one component still running
    for (const thisComponent of endComponents)
      if ('status' in thisComponent && thisComponent.status !== PsychoJS.Status.FINISHED) {
        continueRoutine = true;
        break;
      }
    
    // refresh the screen if continuing
    if (continueRoutine) {
      return Scheduler.Event.FLIP_REPEAT;
    } else {
      return Scheduler.Event.NEXT;
    }
  };
}


function endRoutineEnd(snapshot) {
  return async function () {
    //--- Ending Routine 'end' ---
    for (const thisComponent of endComponents) {
      if (typeof thisComponent.setAutoDraw === 'function') {
        thisComponent.setAutoDraw(false);
      }
    }
    psychoJS.experiment.addData('end.stopped', globalClock.getTime());
    // the Routine "end" was not non-slip safe, so reset the non-slip timer
    routineTimer.reset();
    
    // Routines running outside a loop should always advance the datafile row
    if (currentLoop === psychoJS.experiment) {
      psychoJS.experiment.nextEntry(snapshot);
    }
    return Scheduler.Event.NEXT;
  }
}


function importConditions(currentLoop) {
  return async function () {
    psychoJS.importAttributes(currentLoop.getCurrentTrial());
    return Scheduler.Event.NEXT;
    };
}


async function quitPsychoJS(message, isCompleted) {
  // Check for and save orphaned data
  if (psychoJS.experiment.isEntryEmpty()) {
    psychoJS.experiment.nextEntry();
  }
  psychoJS.window.close();
  psychoJS.quit({message: message, isCompleted: isCompleted});
  
  return Scheduler.Event.QUIT;
}
