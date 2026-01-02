export const gameScript = {
    "title_screen": {
        background: "black",
        onEnter: (game) => {
            // Title screen is now handled by the Landing Page logic in index.html, 
            // but we keep this as the logical start point for the engine.
            game.loadScene('scene_1_intro');
        }
    },

    "scene_1_intro": {
        background: "assets/backgrounds/bg_village_temple.png",
        music: "bgm_intro",
        dialogue: [
            { speaker: "NA", text: "(구연동화처럼) 아주 아주 아주 오~랜 옛날\n예루살렘 성전 옆에는 동물들이 살아가는\n‘이슬 마을’이 있었어요" },
            { speaker: "NA", text: "이슬 마을 동물들은 주일이면 함께 모여서\n하나님께 예배를 드렸지요" },
            { speaker: "NA", text: "그러던 어느 날이었어요!! 이슬 마을에서 누군가\n헌금을 드렸는데 그 헌금이 하나님 마음을 아주\n환하게 밝혔어요" },
            { speaker: "NA", text: "God’s Pick: 진실 된 헌금\n도대체 누가 드린 어떤 헌금이었을까요?" }
        ],
        next: "scene_2_errand_start"
    },

    "scene_2_errand_start": {
        background: "assets/backgrounds/bg_errand_center.png",
        characters: [
            { id: "duri", image: "assets/characters/duri.png", pos: "center" }
        ],
        dialogue: [
            { speaker: "다리", text: "죄솸다 손님… 통신사 할인은 어려우세요~ 예?\n결제를 바나나로요?" },
            { speaker: "NA", text: "이름: 배다리. 고객 만족도 1위!\n리뷰 평균 4.9점, 이슬 마을 best심부름꾼" },
            { speaker: "다리", text: "손님~ 카드나 현금으로만 결제가 가능해—" },
            { type: "effect", name: "shake" },
            { speaker: "다리", text: "(비명)으악!!! 뭐야?!!\n(절규)무,문이 부서졌.. 내 문!!!!" },
            { speaker: "전화기", text: "(멀리서 작게) 여보세요? 여보세요??!" }
        ],
        next: "scene_2_angel_enter"
    },

    "scene_2_angel_enter": {
        background: "assets/backgrounds/bg_errand_center.png",
        characters: [
            { id: "duri", image: "assets/characters/duri.png", pos: "left" },
            { id: "angel", image: "assets/characters/angel.png", pos: "right", animation: "slide-in-right" }
        ],
        dialogue: [
            { speaker: "천사", text: "여기가 심부름센터 맞나?" },
            { speaker: "NA", text: "나천사\n직업: 천사 / 특이사항: 덜렁거림" },
            { speaker: "천사", text: "당신이 그 배달??" },
            { speaker: "다리", text: "배달이 아니고 '배다,리!'인데요?" },
            { speaker: "천사", text: "하하하 그거나 그거나" },
            { speaker: "다리", text: "(발끈) 완전 다르거든요!" },
            { speaker: "천사", text: "하하하 알겠네 배달..아니아니, 다리~\n이 몸은 천국에서 온 나천사라네.\n자네한테 의뢰를 좀 하고 싶은데" },
            { speaker: "다리", text: "의뢰요? 흐음… (독백) 천사의 의뢰라니..." }
        ],
        choices: [
            { text: "수락한다", next: "scene_2_accept" },
            { text: "문이나 고치라고 한다", next: "scene_2_gate_logic" }
        ]
    },

    "scene_2_gate_logic": {
        dialogue: [
            { speaker: "다리", text: "저거 문 고치려면 돈이 얼마야!!가 아니지 습..\n천사의 의뢰라니 인생 역전의 기회일지도 몰라!" },
            { speaker: "다리", text: "무조건 1번!!!" }
        ],
        next: "scene_2_accept"
    },

    "scene_2_accept": {
        background: "assets/backgrounds/bg_errand_center.png",
        characters: [
            { id: "duri", image: "assets/characters/duri.png", pos: "left" },
            { id: "angel", image: "assets/characters/angel.png", pos: "right" }
        ],
        dialogue: [
            { speaker: "다리", text: "(친절) 천사님의 의뢴데 무조건 해야죠~\n무슨 일이신데요?" },
            { speaker: "천사", text: "그러니까 지난 주일에 말일세.\n이슬 마을에서 누군가가 하나님의 마음에 쏙 드는 헌금을 드렸다네." },
            { speaker: "천사", text: "하나님께선 아주 기뻐하시며 그 자에게 복을 주셨지.\n그래서 그 복을 전달하러 가려고 했는데!!" },
            { speaker: "천사", text: "그 주소에 어떤 바보 새가 똥을 싸버렸지 뭔가!\n(하늘을 보며) 저기 저 멍청한 새가..." },
            { speaker: "천사", text: "그러니까 다리, 하나님의 복을 받을 친구가\n누군지 좀 찾아줄 수 있겠나?" },
            { speaker: "다리", text: "에..? 아니 그건 천국에서 다시 여쭤 보는게 빠르지 않을까요?" },
            { speaker: "천사", text: "그게... 내가 이번 달에 사고를 좀 많이 쳤어.\n천국본부에서 내가 또 실수한 걸 알게 되면 꿀밤을 5대는 맞을 거야... 제발...!" },
            { speaker: "다리", text: "흐으음... 내가 그 친구가 누군지 찾을 수 있을까?" }
        ],
        choices: [
            { text: "제가 당장 찾아드리죠", next: "scene_2_fail_hint" },
            { text: "이슬마을의 누군가라니, 쉽지 않네요", next: "scene_3_briefing" }
        ]
    },

    "scene_2_fail_hint": {
        dialogue: [
            { speaker: "다리", text: "나 배다리. 실패한 의뢰가 없다구! 당장 찾을 수 있지!" },
            { speaker: "SYSTEM", text: "※주의※\n지난 주일 헌금을 드린 동물은 38,942마리입니다.\n천국의 힌트가 필요합니다." },
            { speaker: "다리", text: "아앗. 38,942마리를 어떻게 다 만나! 2번 2번!!" }
        ],
        next: "scene_3_briefing"
    },

    "scene_3_briefing": {
        background: "assets/backgrounds/bg_errand_center.png",
        characters: [],
        dialogue: [
            { speaker: "다리", text: "(코난처럼) 이슬마을의 누군가라니, 단서가 더 필요해요!" },
            { speaker: "천사", text: "아, 그건 걱정 말게! 천국본부에서 이슬마을 헌금 명부를 뒤져 후보를 추려줬네." },
            { speaker: "천사", text: "이렇게 세 후보라네." },
            { speaker: "천사", text: "여기 카드 아이콘이 보이지? 이 아이콘을 클릭하면 후보 카드들이 보일걸세.\n만나고 싶은 후보의 카드를 클릭하면 그 후보가 있는 곳으로 이동할 수 있지." },
            { speaker: "천사", text: "그럼 다리! 잘 부탁하네. 미션에 성공하면 내가 아주 넉넉하게 챙겨 주겠네!!" },
            { speaker: "다리", text: "(기대감에 차서) 넉넉하게요..?\n(코난처럼) 미궁을 모르는 베스트 심부름꾼! 진실은 언제나 하나!\n(우렁차게) 믿고 맡겨 주세요" },
            { speaker: "NA", text: "미션: 특별한 헌금으로 하나님의 복을 받을 동물을 찾아라!" },
            { speaker: "다리", text: "흐음 미션을 시작해볼까? 누구를 먼저 만나보지?" }
        ],
        choices: [
            { text: "후보 1. 부자 판다사장 (미구현)", next: "scene_3_briefing" },
            { text: "후보 2. 학생 여리", next: "scene_4_school_start" },
            { text: "후보 3. 캥루맘 (미구현)", next: "scene_3_briefing" }
        ]
    },

    "scene_4_school_start": {
        background: "assets/backgrounds/bg_village_temple.png", // Reusing village as school exterior for now
        characters: [
            { id: "duri", image: "assets/characters/duri.png", pos: "center" }
        ],
        dialogue: [
            { speaker: "다리", text: "(고민하듯) 흐음.. 그래, 어린 아이 같아야 천국에 들어갈 수 있다는 말씀도 있잖아?\n딱 봐도 제일 어려보이는 ‘학생 여리’부터 만나봐야겠다!" },
            { speaker: "NA", text: "(포탈 이동 중...)" },
            { speaker: "다리", text: "으악!! (아파하며)아으. 무슨 포탈이 하늘에서 떨어져...\n하아.. 근데 여기가 어디야?" },
            { speaker: "다리", text: "(읽듯이) 동무리학교..? 여리 학생이 여기서 나오는 건가?" },
            { speaker: "NA", text: "(종소리 딩동댕동~)" },
            { speaker: "다리", text: "어 저깄다!! 안녕하세요! 여리 학생 맞나요?" }
        ],
        next: "scene_4_yeori_meet"
    },

    "scene_4_yeori_meet": {
        background: "assets/backgrounds/bg_village_temple.png",
        characters: [
            { id: "duri", image: "assets/characters/duri.png", pos: "left" },
            { id: "yeori", image: "assets/characters/yeori.png", pos: "right" },
            { id: "doby", image: "assets/characters/doby.png", pos: "far-right" }
        ],
        dialogue: [
            { speaker: "여리", text: "(깜찍하게) 응? 뭐에요?" },
            { speaker: "NA", text: "여리\n직업: 학생 / 특징: 동무리학교 공주님" },
            { speaker: "다리", text: "(0.5초 정적 후 홀려서) 아앗 귀여워! 심장 아파!" },
            { speaker: "도베르만", text: "(경계하며) 으르릉. 여리에게서 떨어져!" },
            { speaker: "여리", text: "(호통치듯) 도비 앉아" },
            { speaker: "도베르만", text: "끼이잉.. (앉음)" },
            { speaker: "여리", text: "누구세요? 저 아세요?" },
            { speaker: "다리", text: "아앗 제가 제 소개를 안 했군요! 저는 심부름꾼 다리예요.\n지난주에 특별한 헌금을 드린 주인공을 찾고 있어요!" },
            { speaker: "다리", text: "혹시 지난주에 여리학생은 어떤 헌금을 드렸는지 이야기 좀 들어볼 수 있을까요?" },
            { speaker: "여리", text: "에? 여리 이야기를요? 아 솔직히 저 그날 헌금 완전 신경 쓰긴 했어요!" }
        ],
        next: "scene_4_yeori_flashback"
    },

    "scene_4_yeori_flashback": {
        background: "assets/backgrounds/bg_village_temple.png", // Using as placeholder for room
        dialogue: [
            { speaker: "여리", text: "그날도 아침에 일어나보니 엄마가 헌금하라고 5코인을 놓고 갔더라고요~" },
            { speaker: "여리", text: "근데 그날따라 헌금을 특별하게 하고 싶은 거 있죠?" },
            { speaker: "여리", text: "그래서 여리가 직접 헌.꾸! 헌금꾸미기를 했어요!!" },
            { speaker: "여리", text: "그렇게 5코인 말고 5억 코인을 드렸답니다! 완전 레전드죠?" }
        ],
        next: "scene_4_yeori_finish"
    },

    "scene_4_yeori_finish": {
        background: "assets/backgrounds/bg_village_temple.png",
        characters: [
            { id: "duri", image: "assets/characters/duri.png", pos: "left" },
            { id: "yeori", image: "assets/characters/yeori.png", pos: "right" }
        ],
        dialogue: [
            { speaker: "여리", text: "아무튼 여리처럼 귀엽게 헌금한 사람은 아마 없을 거예요!\n그 주인공 되면 좋은 거죠? 그 주인공이란 거 저 맞아요!!!" },
            { speaker: "다리", text: "흐음.. 맞아요 제 주변에서도 그렇게 귀엽게 헌금한 동물은 들어본 적도 없어요 그렇다면...!" },
            { speaker: "다리", text: "(독백) 여리 학생이 하나님의 원픽일까?" }
        ],
        choices: [
            { text: "귀여운 헌금이다! 분명히 여리 학생일 거야!", next: "scene_5_yeori_choice" },
            { text: "그래도 가짜 돈은 좀... 다른 후보를 만나보자", next: "scene_3_briefing" }
        ]
    },

    "scene_5_yeori_choice": {
        dialogue: [
            { speaker: "다리", text: "특별한 헌금을 내고 싶었다니 너무 귀엽잖아!\n하나님도 분명 귀여워하시면서 복을 주셨을 거야! 일번! 일번!!" },
            { speaker: "SYSTEM", text: "[ ✓ 선택 완료 ]\n선택 결과가 나천사에게 전송됩니다.\n선택 결과: 학생 여리" }
        ],
        next: "scene_6_yeori_reveal"
    },

    "scene_6_yeori_reveal": {
        background: "black",
        characters: [],
        dialogue: [
            { speaker: "천사", text: "다리! 선택 결과 잘 받았네! 흐음 그런데 말이야..." },
            { speaker: "천사", text: "내가 다시 한 번 검토해보니 여리학생 속마음이 꽤나 시커멓더라고? 여기, 여리 학생의 진실의 속마음이네." }
        ],
        next: "scene_6_yeori_truth"
    },

    "scene_6_yeori_truth": {
        background: "assets/backgrounds/bg_village_temple.png",
        dialogue: [
            { speaker: "여리(속마음)", text: "헌금으로 돈을 내긴 아깝구 안 내기엔 또 찔리니까!" },
            { speaker: "여리(속마음)", text: "헌금할 돈으로는 신상 스티커를 사구 헌금은 대충 만들면 되지! 남은 스티컨 다 내 꺼!!" },
            { speaker: "여리(속마음)", text: "하나님~! 가짜돈이긴 해도 5억이에요~ 흐흐흐흐 난 천재야" }
        ],
        next: "scene_7_failure"
    },

    "scene_7_failure": {
        background: "black",
        dialogue: [
            { speaker: "다리", text: "뭐야!! 귀엽게 드리고 싶다더니 다 거짓말이었어?\n그럼 나 실패한 거야...? 아, 안 돼!!!!" },
            { speaker: "SYSTEM", text: "[MISSION FAILED]\n첫 번째 선택: 오답\n---------------------\n[여리는 자신의 욕망을 위해 가짜 돈을 헌금했다.]" },
            { speaker: "SYSTEM", text: "[NEXT QUEST UNLOCKED]\n남은 후보: 2명\nCOMING SOON…" }
        ],
        next: null
    }
};
