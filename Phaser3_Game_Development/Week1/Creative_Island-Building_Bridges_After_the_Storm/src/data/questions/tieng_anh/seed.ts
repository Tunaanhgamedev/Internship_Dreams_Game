import { buildSubjectBank, type SubjectCurriculumData } from '../types'

const tiengAnhData: SubjectCurriculumData = {
  1: {
    easy: [
      {
        title: 'Greetings & Colors',
        description: 'Basic English greetings and colors for Grade 1.',
        questions: [
          ["What do you say when you meet a friend in the morning?",["Hello","Goodbye","Sorry","Thank you"],0,"\"Hello\" means Xin chào when greeting someone."],
          ["Which word means \"màu đỏ\"?",["Red","Green","Blue","Yellow"],0,"\"Red\" is màu đỏ in English."]
        ]
      },
      {
        title: 'Numbers 1 to 10',
        description: 'Count and recognize basic English numbers.',
        questions: [
          ["Which number is \"five\"?",["3","4","6","5"],3,"One (1), two (2), three (3), four (4), five (5)."],
          ["How many apples are in \"three apples\"?",["2","4","3","5"],2,"\"Three\" means số 3."]
        ]
      }
    ],
    medium: [
      {
        title: 'Animals & School Objects',
        description: 'Identify common animals and classroom items.',
        questions: [
          ['Which animal says "meow"?', ['Dog', 'Cat', 'Bird', 'Fish'], 1, '"Cat" (con mèo) says meow.'],
          ["You use a _____ to write on paper.",["book","desk","bag","pencil"],3,"\"Pencil\" (bút chì) is used for writing."]
        ]
      },
      {
        title: 'Family & Body Parts',
        description: 'Vocabulary about family members and body.',
        questions: [
          ["Who is your \"mother\"?",["Bố","Mẹ","Anh trai","Em gái"],1,"\"Mother\" means mẹ."],
          ['You see things with your _____.', ['ears', 'eyes', 'hands', 'feet'], 1, '"Eyes" (đôi mắt) are used for seeing.']
        ]
      }
    ],
    hard: [
      {
        title: 'Simple Sentences (This is / It is)',
        description: 'Form basic Grade 1 sentences accurately.',
        questions: [
          ['Choose the correct sentence:', ['This is a blue pen.', 'This are a blue pen.', 'Is this a blue pen.', 'Pen blue is this.'], 0, 'Singular subject "This" goes with "is": This is a blue pen.'],
          ["\"I have two _____.\" Which word completes the sentence?",["book","a book","books","booking"],2,"With \"two\" (plural), we add \"-s\": two books."]
        ]
      },
      {
        title: 'Reading Simple Instructions',
        description: 'Understand short classroom commands.',
        questions: [
          ["Your teacher says \"Stand up!\" What should you do?",["Stand on your feet","Sit on the chair","Open your book","Close the door"],0,"\"Stand up\" means đứng dậy."],
          ['What is the opposite of "big"?', ['Tall', 'Small', 'Red', 'Fast'], 1, '"Small" (nhỏ) is the opposite of "big" (to).']
        ]
      }
    ]
  },
  2: {
    easy: [
      {
        title: 'Days & Food',
        description: 'Everyday food and drink vocabulary.',
        questions: [
          ["Which one is a fruit?",["Milk","Bread","Banana","Water"],2,"\"Banana\" (quả chuối) is a fruit."],
          ['What do you drink when you are thirsty?', ['Water', 'Cake', 'Rice', 'Chicken'], 0, 'We drink "water" (nước).']
        ]
      },
      {
        title: 'Shapes & Toys',
        description: 'Name common toys and shapes.',
        questions: [
          ['A ball has a _____ shape.', ['square', 'circle', 'triangle', 'star'], 1, 'A ball is round like a "circle" (hình tròn).'],
          ['Which word means "con diều"?', ['Bike', 'Kite', 'Doll', 'Car'], 1, '"Kite" means con diều.']
        ]
      }
    ],
    medium: [
      {
        title: 'Actions with Can',
        description: 'Talk about abilities using can / cannot.',
        questions: [
          ['A bird can _____.', ['swim', 'fly', 'drive', 'cook'], 1, 'Birds use their wings to "fly" (bay).'],
          ["\"_____ you ride a bike?\" — \"Yes, I can.\"",["Do","Can","Are","Is"],1,"The answer \"Yes, I can\" matches the question word \"Can\"."]
        ]
      },
      {
        title: 'Prepositions of Place (in, on, under)',
        description: 'Describe where objects are located.',
        questions: [
          ['The cat is _____ the table (bên dưới cái bàn).', ['in', 'on', 'under', 'at'], 2, '"Under" means ở bên dưới.'],
          ["Put your books _____ your school bag (bên trong cặp).",["behind","under","in","next"],2,"\"In\" means ở bên trong."]
        ]
      }
    ],
    hard: [
      {
        title: 'Numbers 11 to 20 & Counting',
        description: 'Solve simple English word problems.',
        questions: [
          ["Seven plus eight equals _____.",["fourteen","thirteen","sixteen","fifteen"],3,"7 + 8 = 15, which is \"fifteen\"."],
          ["Choose the correct question for the answer: \"It is a robot.\"",["What is it?","Who is this?","Where is it?","How old are you?"],0,"\"What is it?\" asks about an object."]
        ]
      },
      {
        title: 'Short Dialogue Comprehension',
        description: 'Respond appropriately in everyday conversations.',
        questions: [
          ["\"How old are you?\" — Choose the best reply:",["I am fine, thank you.","My name is Nam.","I am seven years old.","I like apples."],2,"\"How old are you?\" asks about your age."],
          ['"Where is the teddy bear?" — Choose the correct answer:', ['It is on the bed.', 'It is brown.', 'Yes, it is.', 'I have two bears.'], 0, '"Where" asks for a location: "on the bed".']
        ]
      }
    ]
  },
  3: {
    easy: [
      {
        title: 'Verb "To Be" (am / is / are)',
        description: 'Match subjects with the correct form of "to be".',
        questions: [
          ['She _____ my best friend.', ['am', 'is', 'are', 'be'], 1, 'With "She", we use "is".'],
          ['We _____ in class 3A.', ['am', 'is', 'are', 'was'], 2, 'With plural subject "We", we use "are".']
        ]
      },
      {
        title: 'Hobbies & Free Time',
        description: 'Express likes and hobbies in English.',
        questions: [
          ["I like _____ football after school.",["play","plays","played","playing"],3,"After \"like\", we use V-ing: like playing."],
          ["Which word means \"vẽ tranh\"?",["Singing","Dancing","Swimming","Drawing"],3,"\"Drawing\" means vẽ tranh."]
        ]
      }
    ],
    medium: [
      {
        title: 'Present Continuous (is/are + V-ing)',
        description: 'Describe actions happening right now.',
        questions: [
          ["Look! The boys _____ in the yard.",["is running","runs","run","are running"],3,"\"Look!\" signals present continuous; plural \"The boys\" takes \"are running\"."],
          ["My mother is _____ dinner in the kitchen.",["cook","cooking","cooks","cooked"],1,"Present continuous uses \"is + V-ing\": is cooking."]
        ]
      },
      {
        title: 'Rooms in the House & Weather',
        description: 'Vocabulary for rooms and weather conditions.',
        questions: [
          ["Where do you sleep at night?",["Kitchen","Bathroom","Garden","Bedroom"],3,"We sleep in the \"bedroom\" (phòng ngủ)."],
          ["Take an umbrella! It is _____ today.",["rainy","sunny","windy","cloudy"],0,"We use an umbrella when it is \"rainy\" (có mưa)."]
        ]
      }
    ],
    hard: [
      {
        title: 'There is / There are',
        description: 'Distinguish singular and plural nouns with There is/are.',
        questions: [
          ["_____ four chairs around the table.",["There is","It is","There are","They is"],2,"\"Four chairs\" is plural, so we use \"There are\"."],
          ['Choose the sentence with NO grammar mistake:', ['How many pen are there?', 'How many pens is there?', 'How many pens are there?', 'How much pens are there?'], 2, '"How many" is followed by a plural countable noun + "are there".']
        ]
      },
      {
        title: 'Reading & Logic in English',
        description: 'Read a short clue and find the answer.',
        questions: [
          ['"Deliver the rope before the planks." What goes first?', ['Planks', 'Rope', 'Both together', 'Neither'], 1, '"Before" means trước, so the rope goes first.'],
          ["\"Nam has two dogs and three cats. He gives one cat to Mai.\" How many pets does Nam have left?",["Three","Two","Five","Four"],3,"2 + 3 = 5 pets, minus 1 cat = 4 (\"Four\")."]
        ]
      }
    ]
  },
  4: {
    easy: [
      {
        title: 'Telling Time & Daily Routines',
        description: 'Talk about daily schedules and time.',
        questions: [
          ["\"I get up _____ 6:30 every morning.\"",["at","on","in","to"],0,"We use \"at\" before exact clock times: at 6:30."],
          ["What time is \"half past seven\"?",["7:15","6:30","7:45","7:30"],3,"\"Half past seven\" means 7 giờ 30 phút (7:30)."]
        ]
      },
      {
        title: 'Months & Countries',
        description: 'Months of the year and nationalities.',
        questions: [
          ["Which month comes after April?",["May","March","June","February"],0,"The order is March, April, May, June."],
          ["People from Japan are _____.",["Japan","Japans","Japanish","Japanese"],3,"The nationality for Japan is \"Japanese\"."]
        ]
      }
    ],
    medium: [
      {
        title: 'Present Simple (3rd Person Singular)',
        description: 'Use -s / -es correctly with he, she, it.',
        questions: [
          ["My father _____ to work by motorbike every day.",["go","went","going","goes"],3,"With \"My father\" (he), \"go\" becomes \"goes\" in present simple."],
          ["_____ your sister like English?",["Does","Do","Is","Are"],0,"Questions with \"your sister\" (she) use auxiliary \"Does\"."]
        ]
      },
      {
        title: 'Jobs & Places',
        description: 'Connect professions with workplaces.',
        questions: [
          ["A doctor works in a _____.",["school","farm","factory","hospital"],3,"Doctors work in a \"hospital\" (bệnh viện)."],
          ['Who teaches students at school?', ['A farmer', 'A driver', 'A teacher', 'A chef'], 2, 'A "teacher" (giáo viên) teaches students.']
        ]
      }
    ],
    hard: [
      {
        title: 'Past Simple of "To Be" (was / were)',
        description: 'Talk about where people were yesterday.',
        questions: [
          ['Where _____ you yesterday afternoon?', ['was', 'were', 'are', 'is'], 1, 'The past form of "to be" with "you" is "were".'],
          ['My brother _____ at the beach last Sunday.', ['was', 'were', 'is', 'be'], 0, 'Singular subject "My brother" + past time "last Sunday" takes "was".']
        ]
      },
      {
        title: 'Asking for Prices & Directions',
        description: 'Practical English communication for Grade 4.',
        questions: [
          ["\"_____ is this T-shirt?\" — \"It is 90,000 dong.\"",["How much","How many","How old","How tall"],0,"We use \"How much\" to ask about price."],
          ["\"Excuse me, how can I get to the bakery?\" — \"Go straight and _____ left.\"",["take","turn","walk","stop"],1,"The fixed phrase for direction is \"turn left / turn right\"."]
        ]
      }
    ]
  },
  5: {
    easy: [
      {
        title: 'Past Simple (Regular & Irregular Verbs)',
        description: 'Describe completed actions in the past.',
        questions: [
          ["Yesterday, we _____ Ha Long Bay with our family.",["visit","visits","visiting","visited"],3,"\"Yesterday\" requires past simple: visited."],
          ["Last weekend, I _____ to the zoo with my friends.",["go","goes","going","went"],3,"The past simple form of \"go\" is \"went\"."]
        ]
      },
      {
        title: 'Future with "Will" & "Be Going To"',
        description: 'Talk about future plans and predictions.',
        questions: [
          ['Next summer, I _____ visit Phu Quoc Island.', ['will', 'am', 'did', 'was'], 0, '"Will + bare infinitive" expresses a future plan/decision.'],
          ["What will the weather _____ like tomorrow?",["is","was","are","be"],3,"After modal verb \"will\", always use base form \"be\"."]
        ]
      }
    ],
    medium: [
      {
        title: 'Health Advice with "Should"',
        description: 'Give advice about health problems.',
        questions: [
          ["Nam has a toothache. He _____ eat too many sweets.",["should","must","can","should not"],3,"With a toothache, you \"should not\" (không nên) eat too many sweets."],
          ["You have a fever. You should _____ a doctor.",["sees","seeing","saw","see"],3,"After \"should\", always use the base verb: should see."]
        ]
      },
      {
        title: 'Comparatives of Adjectives',
        description: 'Compare two places or objects.',
        questions: [
          ['Ho Chi Minh City is _____ than my hometown.', ['big', 'bigger', 'biggest', 'more big'], 1, 'Short adjective "big" doubles the consonant + -er: bigger than.'],
          ["This story is _____ interesting than that one.",["very","most","more","much"],2,"Long adjectives use \"more + adj + than\": more interesting than."]
        ]
      }
    ],
    hard: [
      {
        title: 'Wh-Questions & Past Simple Negatives',
        description: 'Form accurate past simple questions and negatives.',
        questions: [
          ["\"_____ did you go to Da Nang?\" — \"By plane.\"",["How","What","When","Where"],0,"\"How\" asks about means of transport (\"By plane\")."],
          ['She _____ watch TV last night because she was tired.', ["didn't", "don't", "wasn't", "doesn't"], 0, 'Negative past simple with an ordinary verb uses "didn\'t + V-inf".']
        ]
      },
      {
        title: 'Reading Comprehension (Grade 5)',
        description: 'Infer meaning from a short English passage.',
        questions: [
          ['"Why do you learn English?" — "Because I want to read English comic books." Which word introduces the reason?', ['Why', 'Because', 'Want', 'Comic'], 1, '"Because" introduces the reason answering "Why?".'],
          ["Choose the word whose underlined part is pronounced differently (ending -ed):",["played","watched","cleaned","lived"],1,"\"watched\" ends with /t/, while \"played, cleaned, lived\" end with /d/."]
        ]
      }
    ]
  },
  6: {
    easy: [
      {
        title: 'Adverbs of Frequency',
        description: 'Position of always, usually, often, sometimes, never.',
        questions: [
          ['Choose the sentence with the correct word order:', ['He always is late.', 'He is always on time.', 'Always he is on time.', 'He on time always is.'], 1, 'Adverbs of frequency come AFTER the verb "to be": He is always on time.'],
          ["Mai _____ plays badminton after school (3 times a week).",["never","none","hardly","often"],3,"3 times a week matches \"often\" (thường xuyên)."]
        ]
      },
      {
        title: 'Countable & Uncountable Nouns',
        description: 'Use some, any, much, many correctly.',
        questions: [
          ["Is there _____ milk left in the fridge?",["some","a","many","any"],3,"In questions, we normally use \"any\" with uncountable nouns like \"milk\"."],
          ["There are _____ students in the school library today.",["much","a little","any","many"],3,"\"Students\" is plural countable, so we use \"many\"."]
        ]
      }
    ],
    medium: [
      {
        title: 'First Conditional (Type 1)',
        description: 'Express real future possibilities with If-clauses.',
        questions: [
          ['If we _____ more trees, the air will be cleaner.', ['plant', 'planted', 'will plant', 'planting'], 0, 'Type 1 conditional: If + Present Simple, S + will + V.'],
          ["If it rains tomorrow, we _____ at home.",["will stay","stayed","stay","staying"],0,"The main clause of a Type 1 conditional uses \"will + V\": will stay."]
        ]
      },
      {
        title: 'Superlatives & Possessive Pronouns',
        description: 'Compare three or more items and use mine/yours/theirs.',
        questions: [
          ["Fansipan is the _____ mountain in Viet Nam.",["high","highest","higher","most high"],1,"Superlative of short adjective \"high\" is \"the highest\"."],
          ["This is my bike, and that red one is _____.",["her","hers","she","herself"],1,"Possessive pronoun \"hers\" replaces \"her bike\"."]
        ]
      }
    ],
    hard: [
      {
        title: 'Conjunctions (and, but, so, although)',
        description: 'Connect clauses logically in compound and complex sentences.',
        questions: [
          ["He studied very hard, _____ he passed the exam easily.",["but","although","or","so"],3,"\"So\" introduces a result (vì vậy)."],
          ["_____ the weather was cold, they still went swimming.",["Although","So","Because","And"],0,"\"Although\" (mặc dù) introduces a contrasting clause."]
        ]
      },
      {
        title: 'Modal Verbs (might / must / mustn\'t)',
        description: 'Distinguish possibility, obligation, and prohibition.',
        questions: [
          ["You _____ cross the street when the traffic light is red.",["must","should","mustn't","might"],2,"\"Mustn't\" expresses prohibition (không được phép)."],
          ["Robots _____ help us do all the housework in the future.",["did","mustn't","might","were"],2,"\"Might\" expresses a future possibility."]
        ]
      }
    ]
  },
  7: {
    easy: [
      {
        title: 'Verbs of Liking & Hobbies',
        description: 'Use enjoy, love, hate, detest + V-ing.',
        questions: [
          ["My sister enjoys _____ models in her free time.",["make","to make","making","made"],2,"\"Enjoy\" is always followed by V-ing: enjoys making."],
          ['They are interested _____ collecting old stamps.', ['on', 'at', 'in', 'with'], 2, 'The fixed structure is "be interested in + V-ing/Noun".']
        ]
      },
      {
        title: 'Simple Sentences & Quantifiers',
        description: 'Use a lot of, lots of, a few, a little.',
        questions: [
          ["We only have _____ sugar left, just enough for two cups of tea.",["a little","a few","many","several"],0,"\"Sugar\" is uncountable, so we use \"a little\"."],
          ['She bought _____ apples at the market.', ['a little', 'much', 'a few', 'any'], 2, '"Apples" is plural countable, so "a few" is correct.']
        ]
      }
    ],
    medium: [
      {
        title: 'Comparisons (as...as / different from / the same as)',
        description: 'Compare qualities using Grade 7 structures.',
        questions: [
          ["This painting is not _____ expensive as that one.",["most","more","as","than"],2,"Equality comparison uses \"(not) as + adjective + as\": not as expensive as."],
          ["Life in the countryside is quite different _____ life in the city.",["with","to","from","of"],2,"The standard collocation is \"different from\"."]
        ]
      },
      {
        title: 'Used to & Distance with "It"',
        description: 'Talk about past habits and distances.',
        questions: [
          ['My grandfather _____ live in a small village when he was young.', ['use to', 'used to', 'using to', 'is used to'], 1, '"Used to + V" describes a past habit or state that no longer happens.'],
          ['_____ is about 3 kilometres from my house to school.', ['There', 'This', 'It', 'That'], 2, 'We use dummy subject "It" to state distance: It is about...']
        ]
      }
    ],
    hard: [
      {
        title: 'However / Although / Despite',
        description: 'Master contrast connectors in Grade 7.',
        questions: [
          ["The film had a weak plot. _____, the acting was wonderful.",["Although","However","Despite","Because"],1,"\"However\" connects two sentences and is followed by a comma."],
          ['_____ the heavy rain, the festival went on as planned.', ['Although', 'Despite', 'However', 'Even though'], 1, '"Despite" is followed by a noun phrase ("the heavy rain"), not a clause.']
        ]
      },
      {
        title: 'Future Continuous & Passive Recognition',
        description: 'Identify advanced verb forms.',
        questions: [
          ['At 8 p.m. tomorrow, we _____ solar panels on the roof.', ['will install', 'will be installing', 'installed', 'install'], 1, 'Specific time in the future ("At 8 p.m. tomorrow") uses Future Continuous: will be + V-ing.'],
          ['Which energy source is renewable?', ['Coal', 'Natural gas', 'Solar energy', 'Oil'], 2, 'Solar energy (năng lượng mặt trời) is renewable, while coal, oil, and gas are fossil fuels.']
        ]
      }
    ]
  },
  8: {
    easy: [
      {
        title: 'Comparative Adverbs',
        description: 'Compare how actions are performed.',
        questions: [
          ["A buffalo ploughs _____ than a horse, but it is very strong.",["slow","more slowly","slower","most slowly"],1,"Adverbs ending in -ly form comparatives with \"more\": more slowly."],
          ["She runs _____ than anyone else in her class.",["fastest","more fast","faster","fastly"],2,"\"Fast\" is an irregular/short adverb whose comparative is \"faster\"."]
        ]
      },
      {
        title: 'Past Continuous & When/While',
        description: 'Describe interrupted actions in the past.',
        questions: [
          ['I _____ my homework when the power went out.', ['did', 'was doing', 'am doing', 'have done'], 1, 'An ongoing past action interrupted by another uses Past Continuous: was doing.'],
          ["While they _____ in the park, it suddenly started to rain.",["walked","walk","were walking","are walking"],2,"\"While\" introduces an ongoing background action in Past Continuous."]
        ]
      }
    ],
    medium: [
      {
        title: 'Reported Speech (Statements)',
        description: 'Backshift tenses accurately in indirect speech.',
        questions: [
          ["Lan said: \"I am reading a science book.\" → Lan said that she _____ a science book.",["was reading","is reading","reads","has read"],0,"Present continuous (\"am reading\") shifts back to past continuous (\"was reading\")."],
          ["He said: \"I will visit Da Lat next week.\" → He said he _____ Da Lat the following week.",["would visit","will visit","visited","visits"],0,"\"Will\" changes to \"would\" in reported speech."]
        ]
      },
      {
        title: 'Articles & Complex Sentences',
        description: 'Use a/an/the and zero article accurately.',
        questions: [
          ["_____ Mekong River flows through several Southeast Asian countries.",["A","An","No article","The"],3,"Names of rivers take the definite article \"The\"."],
          ["Unless the west pier is flooded, unload there. Both piers are dry. Where do you unload?",["Both piers","East pier","Neither pier","West pier"],3,"\"Unless\" means \"if not\" — since the west pier is NOT flooded, unload at the west pier."]
        ]
      }
    ],
    hard: [
      {
        title: 'Reported Questions & Passive Voice',
        description: 'Transform questions into reported speech.',
        questions: [
          ['She asked me _____ I liked learning about space.', ['that', 'if', 'what', 'which'], 1, 'Yes/No questions in reported speech use "if" or "whether".'],
          ["The bridge _____ by local engineers after the storm.",["rebuilt","is rebuilding","was rebuilt","has rebuild"],2,"Past simple passive: was/were + past participle (was rebuilt)."]
        ]
      },
      {
        title: 'Prepositions of Time & Place (by, in front of, opposite)',
        description: 'Precision with time deadlines and spatial relations.',
        questions: [
          ["We must finish the science project _____ Friday afternoon.",["during","for","since","by"],3,"\"By + time\" means not later than that deadline."],
          ["Choose the word with a different stress pattern:",["technology","biology","engineer","geography"],2,"\"engineer\" has stress on the 3rd syllable, while the others stress the 2nd syllable."]
        ]
      }
    ]
  },
  9: {
    easy: [
      {
        title: 'Question Words before To-Infinitives',
        description: 'Use what/where/how/when + to V.',
        questions: [
          ["I don't know _____ to solve this difficult math problem.",["how","what","who","which"],0,"\"How to solve\" means cách giải quyết."],
          ["Could you tell me where _____ traditional conical hats?",["to buy","buying","buy","bought"],0,"Question word + to-infinitive: where to buy."]
        ]
      },
      {
        title: 'Phrasal Verbs (Grade 9)',
        description: 'Common phrasal verbs in daily and exam English.',
        questions: [
          ["We should _____ the lights before leaving the classroom to save energy.",["turn on","take up","look after","turn off"],3,"\"Turn off\" means tắt đi."],
          ["She decided to _____ jogging every morning to stay healthy.",["put off","give up","take up","break down"],2,"\"Take up\" means bắt đầu một thói quen/sở thích mới."]
        ]
      }
    ],
    medium: [
      {
        title: 'Wish Clauses (Present Unreal)',
        description: 'Express wishes contrary to present reality.',
        questions: [
          ['I wish I _____ fluent in three foreign languages.', ['am', 'were', 'will be', 'have been'], 1, 'Present wish uses Past Simple ("were" for all subjects in formal grammar).'],
          ["Minh wishes he _____ a bigger garden to grow vegetables.",["has","having","will have","had"],3,"Present wish: S + wish(es) + S + V2/ed (\"had\")."]
        ]
      },
      {
        title: 'Relative Clauses (who, which, whose, where)',
        description: 'Combine sentences using relative pronouns.',
        questions: [
          ["The scientist _____ discovered penicillin was Alexander Fleming.",["who","which","whose","where"],0,"\"Who\" refers to a person acting as subject."],
          ['That is the artisan _____ pottery products won the national award.', ['who', 'which', 'whose', 'whom'], 2, '"Whose" shows possession ("whose pottery products").']
        ]
      }
    ],
    hard: [
      {
        title: 'Double Comparatives & Suggest',
        description: 'Master "The more..., the more..." and suggest structures.',
        questions: [
          ["The _____ you practice speaking English, the more confident you become.",["much","many","most","more"],3,"Double comparative structure: The + comparative..., the + comparative..."],
          ["She suggested _____ a cycling club to protect the environment.",["starting","to start","start","started"],0,"\"Suggest + V-ing\" or \"suggest + (that) + S + (should) + V\"."]
        ]
      },
      {
        title: 'Second Conditional & Sentence Transformation',
        description: 'Handle unreal conditions and high-school entrance exam structures.',
        questions: [
          ["If I _____ you, I would review all the grammar notes carefully.",["were","was","am","be"],0,"Type 2 conditional advice structure: \"If I were you, I would...\"."],
          ["\"It was such a heavy storm that the old bridge collapsed.\" Which sentence has the SAME meaning?",["Although the storm was heavy, the bridge stood.","The storm was too heavy for the bridge.","The storm was so heavy that the old bridge collapsed.","The bridge collapsed before the storm."],2,"\"such + (a/an) + adj + N + that\" transforms to \"so + adj + that\"."]
        ]
      }
    ]
  }
}

const built = buildSubjectBank('tieng_anh', tiengAnhData)

export const tiengAnhLessons = built.lessons
export const tiengAnhQuestions = built.questions
