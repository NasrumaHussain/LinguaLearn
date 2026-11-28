
import { useEffect, useState } from "react";
import "./FullReadingTest.css";

const TEST_DURATION = 35 * 60;
const PREPARATION_DURATION = 2 * 60;

const testData = {
    Korean: {
        sections: [
            {
                title: "Section 1 · Short Passages",
                passage: "수진은 부산에 살고 있습니다. 그녀는 매일 아침 6시에 일어나서 아침을 먹습니다. 8시에 버스를 타고 회사에 갑니다. 점심시간에는 동료들과 식당에서 식사를 합니다. 퇴근 후에는 공원에서 산책하고 집에서 책을 읽습니다.",
                facts: [
                    ["수진은 어디에 살고 있습니까?", "부산", "서울", "대구"],
                    ["수진은 몇 시에 일어납니까?", "6시", "7시", "8시"],
                    ["수진은 어떻게 회사에 갑니까?", "버스로", "기차로", "걸어서"],
                    ["수진은 어디에서 점심을 먹습니까?", "식당", "집", "공원"],
                    ["수진은 누구와 점심을 먹습니까?", "동료들", "가족", "친구들"],
                    ["수진은 퇴근 후 어디에 갑니까?", "공원", "도서관", "시장"],
                    ["수진은 집에서 무엇을 합니까?", "책을 읽습니다", "요리를 합니다", "운동합니다"],
                    ["수진은 아침에 무엇을 합니까?", "아침을 먹습니다", "운동합니다", "청소합니다"],
                    ["수진은 언제 회사에 갑니까?", "아침 8시", "아침 6시", "저녁 8시"],
                    ["글의 중심 내용은 무엇입니까?", "수진의 일상생활", "수진의 여행", "수진의 취미 수업"]
                ]
            },
            {
                title: "Section 2 · Medium Passages",
                passage: "민호는 지난달에 새로운 취미를 시작했습니다. 그는 주말마다 요리 수업에 참석합니다. 처음에는 음식을 만드는 것이 어려웠지만 선생님의 도움으로 조금씩 실력이 좋아졌습니다. 지난주에는 친구들을 위해 김치볶음밥을 만들었습니다. 친구들은 음식이 맛있다고 말했습니다. 민호는 앞으로 다양한 한국 음식을 배우고 싶어 합니다.",
                facts: [
                    ["민호는 언제 새로운 취미를 시작했습니까?", "지난달", "지난주", "작년"],
                    ["민호의 새로운 취미는 무엇입니까?", "요리", "수영", "그림"],
                    ["민호는 언제 수업에 참석합니까?", "주말마다", "매일", "월요일마다"],
                    ["처음에 민호는 무엇이 어려웠습니까?", "음식 만들기", "책 읽기", "운동하기"],
                    ["누가 민호를 도와주었습니까?", "선생님", "친구", "형"],
                    ["민호는 지난주에 무엇을 만들었습니까?", "김치볶음밥", "김밥", "불고기"],
                    ["누구를 위해 음식을 만들었습니까?", "친구들", "선생님", "가족"],
                    ["친구들은 음식에 대해 어떻게 말했습니까?", "맛있다고", "맵다고", "차갑다고"],
                    ["민호의 요리 실력은 어떻게 되었습니까?", "좋아졌습니다", "나빠졌습니다", "변하지 않았습니다"],
                    ["민호는 앞으로 무엇을 배우고 싶어 합니까?", "다양한 한국 음식", "외국어", "음악"]
                ]
            },
            {
                title: "Section 3 · Long Passages",
                passage: "서울시는 시민들이 대중교통을 더 편리하게 이용할 수 있도록 새로운 자전거 대여 서비스를 시작했습니다. 시민들은 휴대전화 앱을 사용하여 가까운 자전거 정류장을 찾을 수 있습니다. 자전거를 빌린 후에는 다른 정류장에 반납해도 됩니다. 이 서비스는 특히 짧은 거리를 이동하는 사람들에게 인기가 있습니다. 시청은 자동차 사용을 줄이고 환경을 보호하는 데 도움이 될 것으로 기대하고 있습니다. 그러나 일부 시민들은 자전거 정류장이 더 많이 필요하다고 생각합니다. 시청은 시민들의 의견을 듣고 서비스를 개선할 계획입니다.",
                facts: [
                    ["어느 도시에서 새로운 서비스를 시작했습니까?", "서울", "부산", "인천"],
                    ["새로운 서비스는 무엇입니까?", "자전거 대여", "택시 예약", "버스 여행"],
                    ["시민들은 무엇을 사용하여 정류장을 찾습니까?", "휴대전화 앱", "신문", "지도책"],
                    ["자전거를 어디에 반납할 수 있습니까?", "다른 정류장", "빌린 곳만", "집 앞"],
                    ["이 서비스는 누구에게 인기가 있습니까?", "짧은 거리를 이동하는 사람", "장거리 운전자", "관광 가이드"],
                    ["시청은 무엇을 줄이고 싶어 합니까?", "자동차 사용", "자전거 이용", "대중교통"],
                    ["이 서비스의 환경적 목적은 무엇입니까?", "환경 보호", "도로 확장", "건물 건설"],
                    ["일부 시민들은 무엇이 더 필요하다고 생각합니까?", "자전거 정류장", "자동차 주차장", "버스 운전사"],
                    ["시청은 앞으로 무엇을 할 계획입니까?", "서비스 개선", "서비스 중단", "요금 인상"],
                    ["글의 주된 목적은 무엇입니까?", "새로운 자전거 서비스 소개", "서울의 역사 설명", "자동차 구매 안내"]
                ]
            }
        ]
    },

    Bangla: {
        sections: [
            {
                title: "Section 1 · Short Passages",
                passage: "রিমা চট্টগ্রামে থাকে। সে প্রতিদিন সকাল সাতটায় ঘুম থেকে ওঠে। নাশতা খেয়ে সে বাসে করে বিশ্ববিদ্যালয়ে যায়। সেখানে সে বাংলা সাহিত্য পড়ে। দুপুরে বন্ধুদের সঙ্গে খাবার খায়। বিকেলে বাড়ি ফিরে সে কিছুক্ষণ বিশ্রাম নেয় এবং পড়াশোনা করে।",
                facts: [
                    ["রিমা কোথায় থাকে?", "চট্টগ্রামে", "ঢাকায়", "সিলেটে"],
                    ["রিমা কখন ঘুম থেকে ওঠে?", "সাতটায়", "ছয়টায়", "আটটায়"],
                    ["রিমা কীভাবে বিশ্ববিদ্যালয়ে যায়?", "বাসে", "ট্রেনে", "হেঁটে"],
                    ["সে বিশ্ববিদ্যালয়ে কী পড়ে?", "বাংলা সাহিত্য", "ইতিহাস", "বিজ্ঞান"],
                    ["রিমা কার সঙ্গে দুপুরের খাবার খায়?", "বন্ধুদের সঙ্গে", "পরিবারের সঙ্গে", "শিক্ষকের সঙ্গে"],
                    ["বিকেলে সে কোথায় ফিরে যায়?", "বাড়িতে", "লাইব্রেরিতে", "বাজারে"],
                    ["বাড়ি ফিরে রিমা কী করে?", "বিশ্রাম ও পড়াশোনা", "খেলাধুলা", "রান্না"],
                    ["বিশ্ববিদ্যালয়ে যাওয়ার আগে সে কী করে?", "নাশতা খায়", "ঘুমায়", "ব্যায়াম করে"],
                    ["রিমা কখন বিশ্ববিদ্যালয়ে যায়?", "সকালে", "দুপুরে", "রাতে"],
                    ["অনুচ্ছেদটির মূল বিষয় কী?", "রিমার দৈনন্দিন জীবন", "রিমার ভ্রমণ", "রিমার ছুটির দিন"]
                ]
            },
            {
                title: "Section 2 · Medium Passages",
                passage: "আরিফ গত বছর একটি ছোট বাগান তৈরি করেছে। তার বাড়ির ছাদে অনেকগুলো টব রয়েছে। সে সেখানে টমেটো, মরিচ এবং ধনেপাতা চাষ করে। প্রতিদিন সকালে গাছে পানি দেয়। প্রথম দিকে কিছু গাছ ভালোভাবে বেড়ে ওঠেনি। পরে সে একজন অভিজ্ঞ প্রতিবেশীর কাছ থেকে পরামর্শ নেয়। এখন তার বাগানে অনেক সবজি হয়। পরিবারের সদস্যরাও এই বাগানের সবজি খেতে পছন্দ করেন।",
                facts: [
                    ["আরিফ কখন বাগান তৈরি করেছে?", "গত বছর", "গত মাসে", "দুই বছর আগে"],
                    ["বাগানটি কোথায়?", "ছাদে", "বারান্দায়", "জমিতে"],
                    ["সে কোন সবজি চাষ করে?", "টমেটো ও মরিচ", "আলু ও পেঁয়াজ", "গাজর ও শসা"],
                    ["আরিফ কখন গাছে পানি দেয়?", "সকালে", "রাতে", "দুপুরে"],
                    ["প্রথম দিকে কী সমস্যা হয়েছিল?", "কিছু গাছ ভালোভাবে বাড়েনি", "সব গাছ শুকিয়ে গিয়েছিল", "টব ভেঙে গিয়েছিল"],
                    ["আরিফ কার কাছ থেকে পরামর্শ নিয়েছিল?", "প্রতিবেশী", "শিক্ষক", "বন্ধু"],
                    ["প্রতিবেশী কেমন ছিলেন?", "অভিজ্ঞ", "নতুন", "অপরিচিত"],
                    ["এখন বাগানে কী হয়?", "অনেক সবজি", "অনেক ফুল", "অনেক ফল"],
                    ["পরিবারের সদস্যরা কী পছন্দ করেন?", "বাগানের সবজি", "বাজারের ফল", "বাইরের খাবার"],
                    ["অনুচ্ছেদটির মূল বিষয় কী?", "ছাদে সবজি চাষ", "নতুন বাড়ি তৈরি", "বাজারে কেনাকাটা"]
                ]
            },
            {
                title: "Section 3 · Long Passages",
                passage: "একটি শহরের উন্নয়নে গণপরিবহনের গুরুত্বপূর্ণ ভূমিকা রয়েছে। প্রতিদিন হাজার হাজার মানুষ বাস, ট্রেন ও অন্যান্য যানবাহনে যাতায়াত করেন। ভালো গণপরিবহন ব্যবস্থা থাকলে মানুষ সহজে কর্মস্থল, শিক্ষাপ্রতিষ্ঠান ও হাসপাতালে পৌঁছাতে পারেন। এতে ব্যক্তিগত গাড়ির ব্যবহার কমে এবং যানজটও হ্রাস পেতে পারে। তবে পরিবহন ব্যবস্থাকে কার্যকর করতে নিয়মিত রক্ষণাবেক্ষণ, নিরাপত্তা এবং সময়সূচি মেনে চলা জরুরি। যাত্রীদেরও পরিষ্কার-পরিচ্ছন্নতা বজায় রাখা এবং অন্যদের প্রতি সম্মান দেখানো উচিত। পরিকল্পিত গণপরিবহন একটি শহরকে আরও বাসযোগ্য করে তুলতে পারে।",
                facts: [
                    ["গণপরিবহন কোন ক্ষেত্রে গুরুত্বপূর্ণ?", "শহরের উন্নয়নে", "কৃষিকাজে", "বিনোদনে"],
                    ["মানুষ কোন যানবাহনে যাতায়াত করেন?", "বাস ও ট্রেন", "জাহাজ ও বিমান", "সাইকেল ও নৌকা"],
                    ["গণপরিবহন মানুষকে কোথায় পৌঁছাতে সাহায্য করে?", "কর্মস্থল ও শিক্ষাপ্রতিষ্ঠানে", "শুধু বাজারে", "শুধু পার্কে"],
                    ["ভালো পরিবহন ব্যবস্থায় কোনটির ব্যবহার কমতে পারে?", "ব্যক্তিগত গাড়ি", "বাস", "ট্রেন"],
                    ["এর ফলে কী কমতে পারে?", "যানজট", "শিক্ষা", "কর্মসংস্থান"],
                    ["পরিবহন ব্যবস্থার জন্য কী জরুরি?", "নিয়মিত রক্ষণাবেক্ষণ", "অনিয়মিত সময়সূচি", "কম নিরাপত্তা"],
                    ["যাত্রীদের কী বজায় রাখা উচিত?", "পরিষ্কার-পরিচ্ছন্নতা", "শব্দদূষণ", "অব্যবস্থা"],
                    ["যাত্রীদের অন্যদের প্রতি কেমন আচরণ করা উচিত?", "সম্মানজনক", "অসৌজন্যমূলক", "উদাসীন"],
                    ["পরিকল্পিত গণপরিবহন কী তৈরি করতে পারে?", "বাসযোগ্য শহর", "বড় যানজট", "দূষিত পরিবেশ"],
                    ["অনুচ্ছেদটির মূল বক্তব্য কী?", "শহরে গণপরিবহনের গুরুত্ব", "ব্যক্তিগত গাড়ির সুবিধা", "শহরের বিনোদন"]
                ]
            }
        ]
    },

    Japanese: {
        sections: [
            {
                title: "Section 1 · Short Passages",
                passage: "さくらさんは大阪に住んでいます。毎朝六時半に起きて、朝ご飯を食べます。それから電車で大学へ行きます。大学では日本の歴史を勉強しています。昼休みには友達と食堂で昼ご飯を食べます。午後は図書館で本を読んでから家に帰ります。",
                facts: [
                    ["さくらさんはどこに住んでいますか。", "大阪", "東京", "京都"],
                    ["何時に起きますか。", "六時半", "七時半", "六時"],
                    ["大学へ何で行きますか。", "電車", "バス", "自転車"],
                    ["大学で何を勉強していますか。", "日本の歴史", "英語", "数学"],
                    ["昼ご飯を誰と食べますか。", "友達", "家族", "先生"],
                    ["昼ご飯をどこで食べますか。", "食堂", "図書館", "家"],
                    ["午後、どこで本を読みますか。", "図書館", "学校の庭", "駅"],
                    ["大学へ行く前に何をしますか。", "朝ご飯を食べます", "本を読みます", "運動します"],
                    ["さくらさんはいつ大学へ行きますか。", "朝", "昼", "夜"],
                    ["この文章の中心は何ですか。", "さくらさんの一日", "大阪の観光", "大学の歴史"]
                ]
            },
            {
                title: "Section 2 · Medium Passages",
                passage: "健太さんは先月から写真を撮ることを始めました。毎週日曜日に近くの公園へ行き、花や鳥の写真を撮ります。最初はカメラの使い方がよく分かりませんでしたが、インターネットで勉強して少しずつ上手になりました。先週は友達と海へ行き、夕日の写真を撮りました。健太さんはいつか自分の写真を展示したいと思っています。",
                facts: [
                    ["健太さんはいつ写真を始めましたか。", "先月", "去年", "先週"],
                    ["健太さんの趣味は何ですか。", "写真", "料理", "音楽"],
                    ["毎週何曜日に公園へ行きますか。", "日曜日", "土曜日", "月曜日"],
                    ["公園で何を撮りますか。", "花や鳥", "車や建物", "人や店"],
                    ["最初に何が分かりませんでしたか。", "カメラの使い方", "道の行き方", "写真の値段"],
                    ["どこで勉強しましたか。", "インターネット", "図書館", "学校"],
                    ["先週、誰と海へ行きましたか。", "友達", "家族", "先生"],
                    ["海で何の写真を撮りましたか。", "夕日", "朝日", "山"],
                    ["健太さんの写真の技術はどうなりましたか。", "上手になりました", "悪くなりました", "変わりませんでした"],
                    ["将来、何をしたいですか。", "写真を展示したい", "店を開きたい", "旅行したい"]
                ]
            },
            {
                title: "Section 3 · Long Passages",
                passage: "最近、多くの町で図書館の役割が変わっています。以前は本を借りたり読んだりする場所として利用されていましたが、現在はさまざまな活動も行われています。例えば、子ども向けの読み聞かせ会や、大人向けのコンピューター講座があります。また、静かに勉強できる場所や、地域の人々が交流する場所としても使われています。しかし、利用者を増やすためには、新しい本を用意し、施設を安全で快適に保つ必要があります。図書館はこれからも地域の学びを支える大切な場所です。",
                facts: [
                    ["最近、図書館の役割はどうなっていますか。", "変わっています", "なくなっています", "小さくなっています"],
                    ["以前、図書館は何のために使われていましたか。", "本を借りたり読んだりするため", "運動するため", "食事するため"],
                    ["子ども向けに何が行われていますか。", "読み聞かせ会", "料理教室", "スポーツ大会"],
                    ["大人向けに何の講座がありますか。", "コンピューター講座", "音楽講座", "料理講座"],
                    ["図書館は何をする場所にもなっていますか。", "交流する場所", "買い物する場所", "仕事をする工場"],
                    ["利用者を増やすために何が必要ですか。", "新しい本", "古い建物", "高い料金"],
                    ["施設はどのように保つ必要がありますか。", "安全で快適", "暗くて狭い", "混雑した状態"],
                    ["図書館は誰の学びを支えますか。", "地域の人々", "旅行者だけ", "子どもだけ"],
                    ["この文章によると、図書館の活動はどうなっていますか。", "多様になっています", "減っています", "なくなっています"],
                    ["文章の主な目的は何ですか。", "現代の図書館の役割を説明する", "本の書き方を教える", "旅行先を紹介する"]
                ]
            }
        ]
    },

    Hindi: {
        sections: [
            {
                title: "Section 1 · Short Passages",
                passage: "रीना जयपुर में रहती है। वह हर सुबह सात बजे उठती है और नाश्ता करती है। इसके बाद वह बस से कॉलेज जाती है। कॉलेज में वह हिंदी साहित्य पढ़ती है। दोपहर में वह अपनी सहेलियों के साथ खाना खाती है। शाम को घर लौटकर वह पढ़ाई करती है और संगीत सुनती है।",
                facts: [
                    ["रीना कहाँ रहती है?", "जयपुर", "दिल्ली", "मुंबई"],
                    ["वह कितने बजे उठती है?", "सात बजे", "छह बजे", "आठ बजे"],
                    ["वह कॉलेज कैसे जाती है?", "बस से", "ट्रेन से", "पैदल"],
                    ["वह कॉलेज में क्या पढ़ती है?", "हिंदी साहित्य", "विज्ञान", "इतिहास"],
                    ["वह दोपहर में किसके साथ खाना खाती है?", "सहेलियों के साथ", "परिवार के साथ", "शिक्षक के साथ"],
                    ["वह शाम को कहाँ लौटती है?", "घर", "बाजार", "पुस्तकालय"],
                    ["घर लौटकर वह क्या करती है?", "पढ़ाई और संगीत", "खेल और व्यायाम", "खरीदारी"],
                    ["कॉलेज जाने से पहले वह क्या करती है?", "नाश्ता", "कसरत", "सफाई"],
                    ["रीना कॉलेज कब जाती है?", "सुबह", "दोपहर", "रात"],
                    ["इस अनुच्छेद का मुख्य विषय क्या है?", "रीना की दिनचर्या", "रीना की यात्रा", "रीना का परिवार"]
                ]
            },
            {
                title: "Section 2 · Medium Passages",
                passage: "अमन ने पिछले साल पौधों की देखभाल करना शुरू किया। उसके घर की बालकनी में कई गमले हैं। वह उनमें तुलसी, पुदीना और टमाटर उगाता है। हर सुबह वह पौधों को पानी देता है। शुरुआत में कुछ पौधे सूख गए थे, इसलिए उसने एक माली से सलाह ली। अब उसके पौधे अच्छी तरह बढ़ रहे हैं। अमन को अपने घर में उगाई गई सब्जियाँ खाना बहुत पसंद है।",
                facts: [
                    ["अमन ने पौधों की देखभाल कब शुरू की?", "पिछले साल", "पिछले महीने", "दो साल पहले"],
                    ["गमले कहाँ रखे हैं?", "बालकनी में", "छत पर", "रसोई में"],
                    ["वह कौन से पौधे उगाता है?", "तुलसी और पुदीना", "आम और केला", "गुलाब और कमल"],
                    ["वह पौधों को कब पानी देता है?", "सुबह", "रात", "दोपहर"],
                    ["शुरुआत में क्या समस्या हुई?", "कुछ पौधे सूख गए", "सभी पौधे बड़े हो गए", "गमले टूट गए"],
                    ["अमन ने किससे सलाह ली?", "माली से", "शिक्षक से", "दोस्त से"],
                    ["अब पौधों की स्थिति कैसी है?", "अच्छी तरह बढ़ रहे हैं", "सूख रहे हैं", "बढ़ नहीं रहे हैं"],
                    ["अमन को क्या खाना पसंद है?", "घर की उगाई सब्जियाँ", "बाहर का खाना", "मिठाइयाँ"],
                    ["अमन ने सलाह क्यों ली?", "पौधों की समस्या के कारण", "घर बदलने के लिए", "खाना बनाने के लिए"],
                    ["इस अनुच्छेद का मुख्य विषय क्या है?", "घर में बागवानी", "खाना पकाना", "यात्रा की तैयारी"]
                ]
            },
            {
                title: "Section 3 · Long Passages",
                passage: "आजकल शहरों में सार्वजनिक परिवहन का महत्व बढ़ रहा है। बस और मेट्रो जैसी सुविधाएँ लोगों को काम, स्कूल और अस्पताल तक पहुँचने में मदद करती हैं। जब अधिक लोग सार्वजनिक परिवहन का उपयोग करते हैं, तो सड़कों पर निजी गाड़ियों की संख्या कम हो सकती है। इससे यातायात और वायु प्रदूषण को कम करने में सहायता मिलती है। लेकिन अच्छी परिवहन व्यवस्था के लिए नियमित रखरखाव, सुरक्षा और सही समय पर सेवाएँ उपलब्ध होना आवश्यक है। यात्रियों को भी नियमों का पालन करना चाहिए और सार्वजनिक स्थानों को साफ रखना चाहिए। बेहतर परिवहन शहरों को अधिक सुविधाजनक बना सकता है।",
                facts: [
                    ["शहरों में किसका महत्व बढ़ रहा है?", "सार्वजनिक परिवहन", "निजी कार", "साइकिल की दुकान"],
                    ["कौन सी सुविधाएँ उदाहरण के रूप में दी गई हैं?", "बस और मेट्रो", "हवाई जहाज और जहाज", "टैक्सी और साइकिल"],
                    ["परिवहन लोगों को कहाँ पहुँचने में मदद करता है?", "काम और स्कूल", "केवल बाजार", "केवल पार्क"],
                    ["सार्वजनिक परिवहन से किसकी संख्या कम हो सकती है?", "निजी गाड़ियाँ", "बसें", "मेट्रो"],
                    ["इससे क्या कम हो सकता है?", "यातायात और प्रदूषण", "शिक्षा", "रोजगार"],
                    ["अच्छी व्यवस्था के लिए क्या आवश्यक है?", "नियमित रखरखाव", "अनियमित सेवा", "कम सुरक्षा"],
                    ["यात्रियों को किसका पालन करना चाहिए?", "नियमों का", "अफवाहों का", "विज्ञापनों का"],
                    ["सार्वजनिक स्थान कैसे रखने चाहिए?", "साफ", "गंदे", "बंद"],
                    ["बेहतर परिवहन शहरों को कैसा बना सकता है?", "अधिक सुविधाजनक", "अधिक प्रदूषित", "कम सुरक्षित"],
                    ["इस अनुच्छेद का मुख्य उद्देश्य क्या है?", "सार्वजनिक परिवहन का महत्व बताना", "कार खरीदने की सलाह देना", "शहरों का इतिहास बताना"]
                ]
            }
        ]
    },

    "Chinese (Mandarin)": {
        sections: [
            {
                title: "Section 1 · Short Passages",
                passage: "小丽住在上海。她每天早上七点起床，吃早饭以后坐地铁去大学。她在大学学习中文和历史。中午，她和同学一起在食堂吃饭。下午下课以后，她去图书馆看书，然后回家。",
                facts: [
                    ["小丽住在哪里？", "上海", "北京", "广州"],
                    ["她几点起床？", "七点", "六点", "八点"],
                    ["她怎么去大学？", "坐地铁", "坐公交车", "走路"],
                    ["她在大学学习什么？", "中文和历史", "数学和科学", "音乐和艺术"],
                    ["她中午和谁吃饭？", "同学", "家人", "老师"],
                    ["她在哪里吃午饭？", "食堂", "图书馆", "家里"],
                    ["下午下课以后她去哪里？", "图书馆", "商店", "公园"],
                    ["去大学以前她做什么？", "吃早饭", "看电影", "运动"],
                    ["她什么时候去大学？", "早上", "下午", "晚上"],
                    ["这篇文章主要介绍什么？", "小丽的日常生活", "上海的历史", "大学的建筑"]
                ]
            },
            {
                title: "Section 2 · Medium Passages",
                passage: "大卫上个月开始学习做饭。他每个星期六参加烹饪课。刚开始的时候，他觉得切菜和准备食物很难。老师给了他很多建议，他也在家里练习。上个星期，他为家人做了一顿晚饭。家人觉得饭菜很好吃。大卫希望以后能学习更多中国菜。",
                facts: [
                    ["大卫什么时候开始学习做饭？", "上个月", "去年", "上个星期"],
                    ["他的新兴趣是什么？", "做饭", "画画", "游泳"],
                    ["他什么时候上烹饪课？", "星期六", "星期一", "星期三"],
                    ["刚开始他觉得什么很难？", "切菜和准备食物", "洗衣服", "打扫房间"],
                    ["谁给了他建议？", "老师", "朋友", "邻居"],
                    ["他在哪里练习？", "家里", "学校", "公园"],
                    ["上个星期他为谁做饭？", "家人", "同学", "老师"],
                    ["家人觉得饭菜怎么样？", "很好吃", "太咸", "不好吃"],
                    ["他的做饭能力怎么样了？", "有了进步", "变差了", "没有变化"],
                    ["他以后想学习什么？", "更多中国菜", "外语", "音乐"]
                ]
            },
            {
                title: "Section 3 · Long Passages",
                passage: "现在，越来越多的城市开始重视公共交通。公共汽车和地铁可以帮助人们方便地去工作、学校和医院。如果更多的人选择公共交通，路上的私家车就可能减少，交通拥堵和空气污染也会得到改善。不过，一个好的交通系统需要定期维修、良好的安全管理和准时的服务。乘客也应该遵守规则，保持车站和车厢的清洁。一个方便、安全的公共交通系统可以让城市生活更加舒适。",
                facts: [
                    ["城市现在越来越重视什么？", "公共交通", "私人飞机", "购物中心"],
                    ["文章提到了哪些交通工具？", "公共汽车和地铁", "轮船和飞机", "自行车和摩托车"],
                    ["公共交通帮助人们去哪里？", "工作和学校", "只有商店", "只有公园"],
                    ["更多人使用公共交通，什么可能减少？", "私家车", "公共汽车", "地铁"],
                    ["公共交通可以改善什么问题？", "交通拥堵和空气污染", "教育和就业", "住房和价格"],
                    ["好的交通系统需要什么？", "定期维修", "停止服务", "减少安全管理"],
                    ["乘客应该遵守什么？", "规则", "广告", "谣言"],
                    ["乘客应该保持哪里清洁？", "车站和车厢", "商店和餐厅", "公园和学校"],
                    ["方便安全的交通系统可以带来什么？", "更舒适的城市生活", "更多的污染", "更严重的拥堵"],
                    ["这篇文章的主要目的是什么？", "介绍公共交通的重要性", "介绍汽车的历史", "推荐旅游景点"]
                ]
            }
        ]
    }
};

function createQuestions(language) {
    return testData[language].sections.flatMap((section, sectionIndex) =>
        section.facts.map((fact, index) => ({
            section: sectionIndex,
            number: sectionIndex * 10 + index + 1,
            question: fact[0],
            options: [fact[1], fact[2], fact[3]],
            correct: 0,
            type: index % 5 === 0
                ? "Main idea"
                : index % 5 === 1
                    ? "Specific information"
                    : index % 5 === 2
                        ? "Comprehension"
                        : index % 5 === 3
                            ? "Vocabulary in context"
                            : "Reading detail"
        }))
    );
}


function createInitialProgress() {
    return {
        answers: {},
        currentQuestion: 0,
        timeLeft: TEST_DURATION,
        preparationTimeLeft: PREPARATION_DURATION,
        examStarted: false,
        instructionsDismissed: false,
        submitted: false
    };
}

function loadProgress(language) {
    try {
        const saved = localStorage.getItem(
            `lingualearn-full-reading-${language}`
        );

        if (!saved) return createInitialProgress();

        const parsed = JSON.parse(saved);

        return {
          ...createInitialProgress(),
          ...parsed,

          answers:
              parsed.answers && typeof parsed.answers === "object"
                  ? parsed.answers
                  : {},

          currentQuestion: Math.max(
              0,
              Math.min(Number(parsed.currentQuestion) || 0, 29)
          ),

          timeLeft: Math.max(
              0,
              Math.min(
                  Number(parsed.timeLeft) || 0,
                  TEST_DURATION
              )
          ),

          preparationTimeLeft: Math.max(
              0,
              Math.min(
                  Number(parsed.preparationTimeLeft ?? PREPARATION_DURATION),
                  PREPARATION_DURATION
              )
          ),

          examStarted: parsed.examStarted === true,
          instructionsDismissed: parsed.instructionsDismissed === true,
          submitted: parsed.submitted === true
      };
    } catch (error) {
        console.error("Could not load reading test progress:", error);
        return createInitialProgress();
    }
}

function FullReadingTest({ language, onBack }) {
    const [progress, setProgress] = useState(
        () => loadProgress(language)
    );

    const storageKey = `lingualearn-full-reading-${language}`;

    const questions = createQuestions(language);
    const sections = testData[language].sections;

    const current = questions[progress.currentQuestion];

    const score = questions.filter(
        (question, index) =>
            progress.answers[index] === question.correct
    ).length;

    const unanswered =
        questions.length - Object.keys(progress.answers).length;

    // Save progress immediately and update the screen.
    function saveProgress(nextProgress) {
        try {
            localStorage.setItem(
                storageKey,
                JSON.stringify(nextProgress)
            );
        } catch (error) {
            console.error("Could not save reading test progress:", error);
        }

        setProgress(nextProgress);
    }

    // Restore saved progress when the selected language changes.
    useEffect(() => {
        setProgress(loadProgress(language));
    }, [language]);

    // Timer: save every second so refreshing does not reset the timer.
    // Preparation and examination countdown.
    useEffect(() => {
        if (progress.submitted) return;

        const timer = setInterval(() => {
            setProgress(previous => {
                if (previous.submitted) return previous;

                let updated;

                // Preparation countdown.
                if (!previous.examStarted) {
                    if (previous.preparationTimeLeft <= 1) {
                        // Automatically start the examination.
                        updated = {
                            ...previous,
                            preparationTimeLeft: 0,
                            examStarted: true,
                            instructionsDismissed: true,
                            timeLeft: TEST_DURATION
                        };
                    } else {
                        updated = {
                            ...previous,
                            preparationTimeLeft:
                                previous.preparationTimeLeft - 1
                        };
                    }
                }

                // Actual examination countdown.
                else {
                    if (previous.timeLeft <= 1) {
                        updated = {
                            ...previous,
                            timeLeft: 0,
                            submitted: true
                        };
                    } else {
                        updated = {
                            ...previous,
                            timeLeft: previous.timeLeft - 1
                        };
                    }
                }

                try {
                    localStorage.setItem(
                        storageKey,
                        JSON.stringify(updated)
                    );
                } catch (error) {
                    console.error("Could not save test progress:", error);
                }

                return updated;
            });
        }, 1000);

        return () => clearInterval(timer);
    }, [progress.submitted, storageKey]);

    function updateAnswer(optionIndex) {
        if (progress.submitted) return;

        const updated = {
            ...progress,
            answers: {
                ...progress.answers,
                [progress.currentQuestion]: optionIndex
            }
        };

        saveProgress(updated);
    }

    function goToQuestion(index) {
        const updated = {
            ...progress,
            currentQuestion: Math.max(
                0,
                Math.min(index, questions.length - 1)
            )
        };

        saveProgress(updated);
    }

    function submitTest() {
        if (!progress.examStarted || progress.submitted) return;

        const confirmed = window.confirm(
            "Are you sure you want to submit your examination? You cannot change your answers afterward."
        );

        if (!confirmed) return;

        saveProgress({
            ...progress,
            submitted: true
        });
    }

    function startExam() {
        if (progress.examStarted || progress.submitted) return;

        saveProgress({
            ...progress,
            examStarted: true,
            instructionsDismissed: true,
            timeLeft: TEST_DURATION
        });
    }

    function dismissInstructions() {
        saveProgress({
            ...progress,
            instructionsDismissed: true
        });
    }

    function closeInstructions() {
        const confirmed = window.confirm(
            "Are you sure you want to leave the Reading Examination instructions? Your examination has not started, so no attempt will be used."
        );

        if (!confirmed) return;

        localStorage.removeItem(storageKey);
        onBack();
    }

    
    function exitTest() {
        const confirmed = window.confirm(
            "End your exam?\n\nLeaving now will terminate your current attempt. You will not be able to restart this same test.\n\nAre you sure you want to exit?"
        );

        if (!confirmed) return;

        localStorage.setItem(
            `lingualearn-full-reading-terminated-${language}`,
            "true"
        );

        localStorage.removeItem(storageKey);

        onBack();
    }


    const displayedTime = progress.examStarted
    ? progress.timeLeft
    : progress.preparationTimeLeft;

    const minutes = Math.floor(displayedTime / 60);
    const seconds = displayedTime % 60;

    if (progress.submitted) {
        return (
            <section className="full-reading">
                <div className="full-result-card">
                    <div className="full-result-icon">🏆</div>
                    <p className="full-eyebrow">MOCK TEST COMPLETED</p>
                    <h1>Your Reading Results</h1>

                    <div className="full-score-circle">
                        <strong>{score}/30</strong>
                        <span>Your score</span>
                    </div>

                    <h2>{Math.round((score / 30) * 100)}%</h2>

                    <p>
                        You answered {score} out of 30 questions correctly.
                    </p>

                    <p>
                        Unanswered questions: {unanswered}
                    </p>

                    <div className="full-review">
                        <h2>Answer Review</h2>

                        {questions.map((question, index) => (
                            <article
                                key={index}
                                className={`full-review-item ${
                                    progress.answers[index] === question.correct
                                        ? "review-right"
                                        : "review-wrong"
                                }`}
                            >
                                <strong>Question {index + 1}</strong>

                                <p>{question.question}</p>

                                <span>
                                    Your answer:{" "}
                                    {progress.answers[index] === undefined
                                        ? "Not answered"
                                        : question.options[
                                            progress.answers[index]
                                        ]}
                                </span>

                                <span>
                                    Correct answer:{" "}
                                    {question.options[question.correct]}
                                </span>
                            </article>
                        ))}
                    </div>

                    <div className="full-actions">
                        <button onClick={onBack}>
                            Back to Exam Preparation
                        </button>
                    </div>
                </div>
            </section>
        );
    }

    return (
        <section className="full-reading">

          {!progress.instructionsDismissed && !progress.submitted && (
            <div className="exam-instructions-overlay">
                <div className="exam-instructions-modal">

                    <button
                        className="exam-instructions-close"
                        onClick={closeInstructions}
                        aria-label="Close examination instructions"
                        type="button"
                    >
                        ×
                    </button>

                    <div className="exam-instructions-icon">📖</div>

                    <p>PREMIUM MOCK EXAM</p>
                    <h2>Examination Instructions</h2>

                    <p className="exam-instructions-description">
                        You are about to begin your 30-question Reading Examination.
                        Please read the instructions carefully.
                    </p>

                    <div className="exam-instruction-detail">
                        <span>Preparation time</span>
                        <strong>2 minutes</strong>
                    </div>

                    <div className="exam-instruction-detail">
                        <span>Examination duration</span>
                        <strong>35 minutes</strong>
                    </div>

                    <ul>
                        <li>You can read passages and navigate questions during preparation.</li>
                        <li>You can select and change answers before and during the examination.</li>
                        <li>The examination starts automatically when preparation time expires.</li>
                        <li>Once started, the examination timer cannot be paused.</li>
                        <li>Your progress is saved if you refresh the page.</li>
                    </ul>

                    <button
                        className="exam-instructions-start"
                        onClick={startExam}
                    >
                        Start Examination Now →
                    </button>

                    <button
                        className="exam-instructions-review"
                        onClick={dismissInstructions}
                    >
                        Review Passages First
                    </button>
                </div>
            </div>
        )}

            <header className="full-test-header">
                <div>
                    <p className="full-eyebrow">PREMIUM MOCK EXAM</p>
                    <h1>Full Reading Test</h1>
                    <span>{language} · 30 Questions · 35 Minutes</span>
                </div>

                {!progress.submitted && (
                    <button
                        className="full-exit-button"
                        onClick={exitTest}
                    >
                        ← Exit Test
                    </button>
                )}

                <div
                    className={`full-timer ${
                        progress.examStarted && progress.timeLeft < 300
                        ? "timer-warning"
                        : ""
                    }`}
                >
                    <span>
                      {progress.examStarted ? "EXAM TIME REMAINING" : "PREPARATION TIME"}
                    </span>

                    <strong>
                        {String(minutes).padStart(2, "0")}:
                        {String(seconds).padStart(2, "0")}
                    </strong>
                </div>
            </header>

            <div className="full-progress-card">
                <div>
                    <span>Test progress</span>

                    <strong>
                        {Object.keys(progress.answers).length}/30 answered
                    </strong>
                </div>

                <div className="full-progress-track">
                    <div
                        style={{
                            width: `${
                                (Object.keys(progress.answers).length / 30) * 100
                            }%`
                        }}
                    />
                </div>
            </div>

            {!progress.examStarted && (
              <div className="exam-preparation-banner">
                  <div>
                      <strong>Preparation Period</strong>
                      <p>
                          Review the passages and questions before starting.
                          The examination will begin automatically when time expires.
                      </p>
                  </div>

                  <button onClick={startExam}>
                      Start Examination →
                  </button>
              </div>
          )}

            <div className="full-test-layout">
                <div className="full-question-area">
                    <div className="full-section-label">
                        {sections[current.section].title}
                    </div>

                    <article className="full-passage-card">
                        <h2>Reading Passage</h2>
                        <p>{sections[current.section].passage}</p>
                    </article>

                    <article className="full-question-card">
                        <div className="full-question-meta">
                            <span>
                                Question {current.number} of 30
                            </span>

                            <span>{current.type}</span>
                        </div>

                        <h2>{current.question}</h2>

                        <div className="full-options">
                            {current.options.map((option, index) => (
                                <button
                                    key={index}
                                    className={
                                        progress.answers[
                                            progress.currentQuestion
                                        ] === index
                                            ? "full-option selected"
                                            : "full-option"
                                    }
                                    onClick={() => updateAnswer(index)}
                                >
                                    <span>
                                        {String.fromCharCode(65 + index)}
                                    </span>

                                    {option}
                                </button>
                            ))}
                        </div>
                    </article>

                    <div className="full-navigation">
                        <button
                            onClick={() =>
                                goToQuestion(progress.currentQuestion - 1)
                            }
                            disabled={progress.currentQuestion === 0}
                        >
                            ← Previous
                        </button>

                        {progress.currentQuestion < 29 ? (
                            <button
                                onClick={() =>
                                    goToQuestion(
                                        progress.currentQuestion + 1
                                    )
                                }
                            >
                                Next Question →
                            </button>
                        ) : (
                            <button
                                onClick={submitTest}
                                disabled={!progress.examStarted}
                            >
                                Submit Test →
                            </button>
                        )}
                    </div>
                </div>

                <aside className="full-question-sidebar">
                    <h3>Question Navigator</h3>
                    <p>Select a question to visit it.</p>

                    <div className="full-number-grid">
                        {questions.map((question, index) => (
                            <button
                                key={index}
                                onClick={() => goToQuestion(index)}
                                className={[
                                    progress.currentQuestion === index
                                        ? "active"
                                        : "",
                                    progress.answers[index] !== undefined
                                        ? "answered"
                                        : ""
                                ].join(" ")}
                            >
                                {index + 1}
                            </button>
                        ))}
                    </div>

                    <div className="full-legend">
                        <span>
                            <i className="legend-current" /> Current
                        </span>

                        <span>
                            <i className="legend-answered" /> Answered
                        </span>

                        <span>
                            <i className="legend-unanswered" /> Unanswered
                        </span>
                    </div>

                    <div className="full-unanswered">
                        {unanswered} questions unanswered
                    </div>

                    <button
                        className="full-submit-button"
                        onClick={submitTest}
                        disabled={!progress.examStarted}
                    >
                        Submit Full Test
                    </button>
                </aside>
            </div>
        </section>
    );
}

export default FullReadingTest;

