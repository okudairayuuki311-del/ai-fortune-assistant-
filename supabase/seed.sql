-- Seed data for AI Fortune Assistant
-- Covers 6 representative categories (love, reconciliation, marriage, work, money, general)
-- across 4 languages (ja, vi, en, zh). Add more rows later following the same pattern to expand
-- coverage (one_sided_love, career_change, relationships, family).

-- =========================================================
-- guide_contents (language, category, title, content, questions_to_ask, caution_points)
-- =========================================================

insert into guide_contents (language, category, title, content, questions_to_ask, caution_points) values
('ja', 'love', '恋愛相談の進め方', '相手との関係性（片思い・交際中など）を最初に確認し、お客様が何に一番悩んでいるかを整理します。過去の経緯より「これからどうしたいか」に焦点を当てると鑑定文が作りやすくなります。',
 '相手との関係性は？（片思い/交際中/複雑な関係）
連絡頻度はどのくらい？
一番不安に思っていることは？
将来どうなりたいと考えていますか？',
 '「絶対にうまくいく」「必ず両想いになる」などの断定表現は避けてください。可能性・傾向として伝えましょう。'),
('ja', 'reconciliation', '復縁相談の進め方', '別れた経緯と現在の連絡状況を確認しましょう。お客様の気持ちが復縁だけに向きすぎている場合は、自己理解や次の一歩を考えるヒントも添えると安心感が生まれます。',
 '別れた理由は？
現在も連絡は取れていますか？
どのくらいの期間が経ちましたか？
復縁後にどう変わりたいですか？',
 '「絶対に復縁できます」という断定は避け、「行動次第で可能性が変わります」という表現を使いましょう。'),
('ja', 'marriage', '結婚相談の進め方', '結婚を考えている相手がいるか、時期の希望があるかを確認します。焦りが強いお客様には、現実的な行動アドバイスを添えると信頼されやすくなります。',
 '結婚を考えている相手はいますか？
希望する時期はありますか？
家族や周囲の状況は？
結婚に対して一番不安なことは？',
 '「結婚できる」「絶対に結ばれる」という断定は避け、「可能性がある」という表現にとどめましょう。'),
('ja', 'work', '仕事相談の進め方', '現在の職場での悩みか、将来のキャリアの悩みかを区別しましょう。お客様の強みを引き出す質問をすると前向きな鑑定文が作りやすくなります。',
 '今のお仕事で一番の悩みは？
職場の人間関係はいかがですか？
今後挑戦したいことはありますか？
どんな働き方を望みますか？',
 '職場の人間関係について断定的な決めつけをせず、「傾向」として伝えましょう。'),
('ja', 'money', '金運相談の進め方', '収入面の悩みか、支出・貯蓄の悩みかを整理します。投資や副業の話が出た場合も、断定的な助言は避け、自己判断を促す形にしましょう。',
 '今一番気になっているお金の悩みは？
収入・支出どちらの相談ですか？
将来のために準備したいことは？
最近の金運で気になった出来事は？',
 '「必ず儲かる」「投資で成功する」など投資の断定的アドバイスは絶対にしないでください。'),
('ja', 'general', '総合運相談の進め方', 'お客様が今一番気にしているジャンルを最初に把握し、そこから話を広げましょう。総合運は複数ジャンルにまたがるため、優先順位をつけて鑑定するとわかりやすくなります。',
 '今一番気になっていることは何ですか？
最近変化があったことはありますか？
この先半年でどうなりたいですか？
今の生活で満足している点は？',
 '不安を煽る表現は避け、前向きな行動につながる言葉を選びましょう。'),

('vi', 'love', 'Cách tiến hành tư vấn tình duyên', 'Trước tiên hãy xác nhận mối quan hệ hiện tại (đơn phương, đang hẹn hò...) và điều khách hàng đang lo lắng nhất. Tập trung vào "muốn điều gì tiếp theo" thay vì chỉ nói về quá khứ sẽ giúp bài luận giải tự nhiên hơn.',
 'Mối quan hệ hiện tại với đối phương là gì?
Tần suất liên lạc như thế nào?
Điều gì khiến bạn lo lắng nhất?
Bạn mong muốn tương lai ra sao?',
 'Tránh các khẳng định tuyệt đối như "chắc chắn sẽ thành công". Hãy diễn đạt theo hướng xu hướng và khả năng.'),
('vi', 'reconciliation', 'Cách tiến hành tư vấn tái hợp', 'Xác nhận lý do chia tay và tình trạng liên lạc hiện tại. Nếu khách hàng quá tập trung vào việc tái hợp, hãy gợi ý thêm về việc hiểu bản thân và bước tiếp theo để họ an tâm hơn.',
 'Lý do chia tay là gì?
Hiện tại còn liên lạc không?
Đã bao lâu kể từ khi chia tay?
Bạn muốn thay đổi điều gì sau khi tái hợp?',
 'Tránh nói "chắc chắn sẽ tái hợp được", thay vào đó dùng "khả năng sẽ thay đổi tùy theo hành động của bạn".'),
('vi', 'marriage', 'Cách tiến hành tư vấn hôn nhân', 'Xác nhận đã có đối tượng kết hôn hay chưa và mong muốn về thời điểm. Với khách hàng đang vội vàng, lời khuyên thực tế sẽ giúp tăng độ tin cậy.',
 'Bạn đã có đối tượng để kết hôn chưa?
Bạn mong muốn thời điểm nào?
Gia đình và xung quanh thế nào?
Điều gì khiến bạn lo lắng nhất về hôn nhân?',
 'Tránh khẳng định "chắc chắn sẽ kết hôn", chỉ nên nói về khả năng.'),
('vi', 'work', 'Cách tiến hành tư vấn công việc', 'Phân biệt rõ vấn đề tại nơi làm việc hiện tại hay vấn đề về sự nghiệp tương lai. Đặt câu hỏi khai thác điểm mạnh của khách hàng sẽ giúp bài luận giải tích cực hơn.',
 'Điều gì đang khiến bạn lo lắng nhất trong công việc?
Quan hệ nơi làm việc thế nào?
Bạn muốn thử thách điều gì sắp tới?
Bạn mong muốn cách làm việc như thế nào?',
 'Không nên khẳng định tuyệt đối về quan hệ nơi làm việc, hãy nói theo hướng xu hướng.'),
('vi', 'money', 'Cách tiến hành tư vấn tài lộc', 'Phân biệt vấn đề về thu nhập hay chi tiêu/tiết kiệm. Nếu khách hàng hỏi về đầu tư hay kinh doanh phụ, tránh đưa lời khuyên khẳng định, hãy khuyến khích tự quyết định.',
 'Điều gì đang khiến bạn lo lắng nhất về tiền bạc?
Bạn muốn tư vấn về thu nhập hay chi tiêu?
Bạn muốn chuẩn bị gì cho tương lai?
Gần đây có sự kiện nào về tài lộc đáng chú ý?',
 'Tuyệt đối không đưa ra lời khuyên khẳng định về đầu tư như "chắc chắn sẽ có lãi".'),
('vi', 'general', 'Cách tiến hành tư vấn vận mệnh tổng quát', 'Trước tiên nắm bắt chủ đề khách hàng quan tâm nhất rồi mở rộng từ đó. Vận mệnh tổng quát bao trùm nhiều chủ đề nên hãy sắp xếp theo thứ tự ưu tiên để dễ luận giải.',
 'Điều gì bạn đang quan tâm nhất hiện nay?
Gần đây có thay đổi gì không?
Bạn muốn cuộc sống thế nào trong 6 tháng tới?
Điều gì trong cuộc sống hiện tại khiến bạn hài lòng?',
 'Tránh gây hoang mang, hãy chọn lời lẽ hướng đến hành động tích cực.'),

('en', 'love', 'How to approach a love consultation', 'First confirm the current relationship status (one-sided love, dating, etc.) and what the client is most worried about. Focusing on "what they want next" rather than the past makes the reading easier to write.',
 'What is your current relationship with this person?
How often do you two communicate?
What worries you the most right now?
What future are you hoping for?',
 'Avoid absolute statements like "this will definitely work out." Use tendency and possibility language instead.'),
('en', 'reconciliation', 'How to approach a reconciliation consultation', 'Confirm the reason for the breakup and current contact status. If the client is overly fixated on getting back together, add hints about self-understanding and next steps to bring reassurance.',
 'What was the reason for the breakup?
Are you still in contact?
How long has it been since you broke up?
How would you like things to be different if you got back together?',
 'Avoid saying "you will definitely get back together" — use "the outcome can change depending on your actions" instead.'),
('en', 'marriage', 'How to approach a marriage consultation', 'Check whether the client already has someone in mind for marriage and whether they have a preferred timeline. For clients who feel rushed, practical advice builds trust.',
 'Do you have someone in mind for marriage?
Do you have a preferred timeline?
What is the situation with family and those around you?
What worries you most about marriage?',
 'Avoid saying "you will definitely get married" — speak only in terms of possibility.'),
('en', 'work', 'How to approach a work consultation', 'Distinguish between concerns about the current workplace and concerns about future career direction. Asking questions that draw out the client''s strengths helps create a more positive reading.',
 'What is your biggest concern at work right now?
How are your relationships at the workplace?
What would you like to try next?
What kind of working style do you want?',
 'Avoid making definitive judgments about workplace relationships — describe them as tendencies.'),
('en', 'money', 'How to approach a money consultation', 'Distinguish between income concerns and spending/savings concerns. If investment or side business comes up, avoid definitive advice and instead encourage the client to make their own decisions.',
 'What is your biggest money concern right now?
Is this about income or spending?
What would you like to prepare for the future?
Has anything notable happened with your finances recently?',
 'Never give definitive investment advice such as "you will certainly profit."'),
('en', 'general', 'How to approach a general fortune consultation', 'First understand which area the client cares about most, then expand from there. Since general fortune spans multiple areas, prioritizing topics makes the reading clearer.',
 'What are you most concerned about right now?
Has anything changed recently?
How would you like your life to be in six months?
What about your current life are you satisfied with?',
 'Avoid language that stirs anxiety — choose words that lead to positive action.'),

('zh', 'love', '恋爱咨询的进行方式', '首先确认与对方的关系（单相思、交往中等），了解客户最担心的事情。比起过去的经过，聚焦"今后想怎么做"会让解读文更容易撰写。',
 '与对方目前是什么关系？
联系频率如何？
您最担心的是什么？
您希望未来会怎样？',
 '请避免"一定会顺利""绝对会两情相悦"等断定表达，应以倾向和可能性来表达。'),
('zh', 'reconciliation', '复合咨询的进行方式', '确认分手的原因和目前的联系状况。如果客户过于执着于复合，可以加入关于自我理解和下一步行动的建议，让对方更安心。',
 '分手的原因是什么？
目前还有联系吗？
分手多久了？
复合后您希望有什么改变？',
 '避免说"一定能复合"，应使用"结果会因您的行动而改变"这样的表达。'),
('zh', 'marriage', '婚姻咨询的进行方式', '确认是否已有结婚对象以及对时间的期望。对于比较着急的客户，给予现实的建议会更容易获得信任。',
 '您是否已有结婚对象？
您希望的时间是什么时候？
家人和周围的情况如何？
您对婚姻最担心的是什么？',
 '避免说"一定会结婚"，应仅以可能性来表达。'),
('zh', 'work', '工作咨询的进行方式', '区分是目前职场的烦恼还是未来职业发展的烦恼。多提问引出客户的优势，有助于写出更积极的解读内容。',
 '您目前工作上最大的烦恼是什么？
职场人际关系如何？
您今后想挑战什么？
您希望怎样的工作方式？',
 '不要对职场人际关系做断定性判断，应以倾向来表达。'),
('zh', 'money', '财运咨询的进行方式', '区分是收入方面的烦恼还是支出/储蓄方面的烦恼。如果涉及投资或副业话题，避免断定性建议，应鼓励客户自行判断。',
 '您目前最担心的金钱问题是什么？
是关于收入还是支出的咨询？
您希望为未来做哪些准备？
最近财运方面有什么值得注意的事？',
 '绝对不要对投资给出断定性建议，例如"一定会赚钱"。'),
('zh', 'general', '总运咨询的进行方式', '首先了解客户目前最关心的领域，然后从那里展开话题。总运涉及多个领域，按优先顺序解读会更清晰易懂。',
 '您目前最关心的是什么？
最近有什么变化吗？
未来半年您希望生活是什么样子？
您对现在的生活有哪些满意的地方？',
 '避免使用煽动不安的表达，应选择引导积极行动的措辞。')
on conflict do nothing;

-- =========================================================
-- reading_templates (language, category, title, template_text)
-- =========================================================

insert into reading_templates (language, category, title, template_text) values
('ja', 'love', '恋愛：片思い・交際初期の型', '{customer_name}様\n\nご相談ありがとうございます。今の状況を拝見すると、お二人の関係には少しずつ距離が縮まる可能性が見えています。焦らず、自然なペースで気持ちを伝えていくことがポイントになりそうです。\n\n今後は、相手の反応をよく見ながら、無理のない範囲で連絡を重ねていくと良い流れにつながる傾向があります。ご自身の気持ちを大切にしながら進めてくださいね。'),
('ja', 'reconciliation', '復縁：関係修復の型', '{customer_name}様\n\n今回のご相談、大切な気持ちを伝えていただきありがとうございます。お二人の間には、まだつながりが残っている可能性が感じられます。ただし復縁は行動次第で結果が変わる部分も大きいため、焦らず今のご自身を整えることも大切です。\n\n連絡を取る際は、過去を責めるのではなく、今の気持ちを穏やかに伝えることを意識してみてください。'),
('ja', 'marriage', '結婚：将来を見据える型', '{customer_name}様\n\nご結婚について前向きに考えていらっしゃる様子が伝わってきます。今の関係性を大切に育てていくことで、将来につながる可能性が高まっていく傾向があります。\n\n具体的な話し合いのタイミングは、お二人のペースを大切にしながら、自然な流れで訪れることが多いようです。'),
('ja', 'work', '仕事：現状打開の型', '{customer_name}様\n\n今のお仕事における状況を拝見すると、努力が少しずつ形になっていく傾向が見られます。人間関係で悩まれている場合も、ご自身の立ち振る舞いを整えることで良い変化につながる可能性があります。\n\n無理をしすぎず、ご自身のペースを保ちながら次の一歩を考えていきましょう。'),
('ja', 'money', '金運：安定を目指す型', '{customer_name}様\n\n金運については、日々の小さな積み重ねが安定につながっていく傾向が見えます。大きな決断をする前には、情報をしっかり集めて、ご自身で納得したうえで判断することをおすすめします。\n\n投資などについては専門家にもご相談いただきながら、慎重に進めてくださいね。'),
('ja', 'general', '総合運：バランスを整える型', '{customer_name}様\n\n全体の運気を見ると、今は生活のバランスを整える時期にあるようです。無理に何かを急ぐよりも、今ある環境を大切にすることで、これからの変化がスムーズに進む可能性があります。\n\nご自身の心と体を労わりながら、日々を過ごしてくださいね。'),

('vi', 'love', 'Mẫu tình duyên: giai đoạn đầu/đơn phương', 'Gửi {customer_name},\n\nCảm ơn bạn đã chia sẻ. Nhìn vào tình huống hiện tại, mối quan hệ giữa hai người có xu hướng dần trở nên gần gũi hơn. Đừng vội vàng, hãy truyền đạt cảm xúc theo nhịp độ tự nhiên của bạn.\n\nThời gian tới, hãy quan sát phản ứng của đối phương và duy trì liên lạc ở mức độ vừa phải, điều này có xu hướng dẫn đến kết quả tốt. Hãy trân trọng cảm xúc của chính mình khi tiến về phía trước nhé.'),
('vi', 'reconciliation', 'Mẫu tái hợp: hàn gắn mối quan hệ', 'Gửi {customer_name},\n\nCảm ơn bạn đã chia sẻ những cảm xúc quan trọng này. Có vẻ như vẫn còn sự kết nối giữa hai người. Tuy nhiên, kết quả tái hợp phụ thuộc nhiều vào hành động, vì vậy hãy dành thời gian để hoàn thiện bản thân trước khi vội vàng.\n\nKhi liên lạc lại, hãy tránh trách móc quá khứ mà nên truyền đạt cảm xúc hiện tại một cách nhẹ nhàng.'),
('vi', 'marriage', 'Mẫu hôn nhân: hướng đến tương lai', 'Gửi {customer_name},\n\nCó thể thấy bạn đang suy nghĩ tích cực về hôn nhân. Việc trân trọng và vun đắp mối quan hệ hiện tại có xu hướng làm tăng khả năng tiến đến tương lai.\n\nThời điểm để bàn bạc cụ thể thường đến một cách tự nhiên khi cả hai giữ được nhịp độ phù hợp với nhau.'),
('vi', 'work', 'Mẫu công việc: vượt qua khó khăn hiện tại', 'Gửi {customer_name},\n\nNhìn vào tình hình công việc hiện tại, nỗ lực của bạn có xu hướng dần đơm hoa kết trái. Nếu đang gặp khó khăn về quan hệ nơi làm việc, việc điều chỉnh cách ứng xử của bản thân có thể mang lại thay đổi tích cực.\n\nĐừng cố gắng quá sức, hãy giữ nhịp độ của riêng mình khi nghĩ đến bước tiếp theo.'),
('vi', 'money', 'Mẫu tài lộc: hướng đến sự ổn định', 'Gửi {customer_name},\n\nVề tài lộc, những tích lũy nhỏ hàng ngày có xu hướng dẫn đến sự ổn định. Trước khi đưa ra quyết định lớn, bạn nên thu thập đầy đủ thông tin và tự mình cân nhắc kỹ trước khi quyết định.\n\nVới các vấn đề đầu tư, hãy tham khảo thêm ý kiến chuyên gia và tiến hành một cách thận trọng nhé.'),
('vi', 'general', 'Mẫu vận mệnh tổng quát: cân bằng cuộc sống', 'Gửi {customer_name},\n\nNhìn chung vận mệnh hiện tại, đây có vẻ là thời điểm để cân bằng lại cuộc sống. Thay vì vội vàng thúc đẩy điều gì đó, trân trọng môi trường hiện có có thể giúp những thay đổi sắp tới diễn ra suôn sẻ hơn.\n\nHãy chăm sóc tốt cho cả tâm hồn và cơ thể của mình trong thời gian tới nhé.'),

('en', 'love', 'Love: early stage / one-sided love template', 'Dear {customer_name},\n\nThank you for sharing this with me. Looking at your current situation, there is a tendency for the distance between you two to gradually close. There''s no need to rush — sharing your feelings at your own natural pace seems to be key.\n\nGoing forward, watching the other person''s reactions and keeping in touch at a comfortable pace tends to lead to a good flow. Please take care of your own feelings as you move forward.'),
('en', 'reconciliation', 'Reconciliation: rebuilding the relationship template', 'Dear {customer_name},\n\nThank you for trusting me with such an important feeling. It seems there is still a connection between you two. That said, the outcome of reconciliation depends largely on actions, so it may help to take this time to also work on yourself rather than rushing.\n\nWhen reaching out, try to gently share how you feel now rather than dwelling on the past.'),
('en', 'marriage', 'Marriage: looking toward the future template', 'Dear {customer_name},\n\nIt seems you are thinking positively about marriage. Nurturing your current relationship with care tends to increase the possibility of moving toward the future together.\n\nThe right time for a concrete conversation often arrives naturally when you both keep a pace that suits you as a couple.'),
('en', 'work', 'Work: breaking through the current situation template', 'Dear {customer_name},\n\nLooking at your current work situation, your efforts seem to be gradually taking shape. If workplace relationships are a concern, adjusting your own approach may lead to a positive change.\n\nPlease don''t push yourself too hard — keep your own pace as you think about the next step.'),
('en', 'money', 'Money: aiming for stability template', 'Dear {customer_name},\n\nWhen it comes to money, small daily habits tend to lead to greater stability over time. Before making any major decisions, it may help to gather solid information and decide only once you feel confident.\n\nFor investment matters, please consult a qualified professional and proceed carefully.'),
('en', 'general', 'General fortune: finding balance template', 'Dear {customer_name},\n\nLooking at your overall fortune, this seems to be a time for restoring balance in your life. Rather than rushing to force change, valuing what you already have may help upcoming changes unfold smoothly.\n\nPlease take good care of both your mind and body during this time.'),

('zh', 'love', '恋爱：单相思/交往初期模板', '{customer_name}様\n\n感谢您的分享。从目前的情况来看，两人之间的距离有逐渐拉近的倾向。不必着急，按照自己自然的节奏传达心意即可。\n\n今后可以多留意对方的反应，在不勉强的范围内保持联系，这样的做法有助于形成良好的走向。请珍惜自己的感受，慢慢前进。'),
('zh', 'reconciliation', '复合：修复关系模板', '{customer_name}様\n\n感谢您分享这份重要的心情。两人之间似乎仍留有联系。不过复合的结果很大程度上取决于行动，所以不妨先花时间调整好自己的状态，不必操之过急。\n\n联系对方时，建议不要责怪过去，而是平和地传达现在的心情。'),
('zh', 'marriage', '婚姻：展望未来模板', '{customer_name}様\n\n可以感受到您对结婚抱有积极的想法。用心经营目前的关系，有助于提高未来走向婚姻的可能性。\n\n具体商谈的时机往往会在两人保持适合彼此的节奏时自然到来。'),
('zh', 'work', '工作：突破现状模板', '{customer_name}様\n\n从目前的工作状况来看，您的努力正逐渐显现成果。如果在职场人际关系上有烦恼，调整自己的应对方式也有可能带来积极的变化。\n\n请不要过度勉强自己，按照自己的节奏来考虑下一步。'),
('zh', 'money', '财运：追求稳定模板', '{customer_name}様\n\n关于财运，日常的小积累有助于带来稳定。在做出重大决定之前，建议充分收集信息，并在自己认可后再做判断。\n\n关于投资等事宜，也请咨询专业人士，谨慎进行。'),
('zh', 'general', '总运：调整平衡模板', '{customer_name}様\n\n从整体运势来看，现在似乎是调整生活平衡的时期。比起急于求成，珍惜现有的环境更有可能让今后的变化顺利展开。\n\n请在照顾好身心的同时，度过每一天。')
on conflict do nothing;

-- =========================================================
-- social_post_templates (language, platform, category, title, template_text)
-- =========================================================

insert into social_post_templates (language, platform, category, title, template_text) values
('ja', 'x', 'general', '集客投稿：占い師デビュー告知', '占い鑑定はじめました🔮\n恋愛・仕事・金運など、どんなご相談も丁寧に鑑定いたします。\nお悩みの方はお気軽にDMください✨\n#占い #占い師 #鑑定'),
('ja', 'instagram', 'general', '集客投稿：日常投稿型', '今日もたくさんのご相談ありがとうございました🙏\n一人ひとりのお悩みに寄り添いながら、鑑定させていただいています。\n気になることがあればDMまでお気軽にどうぞ🔮'),
('ja', 'coconala', 'general', 'ココナラ集客文', '【初心者様も安心】お客様のお悩みに寄り添い、丁寧な鑑定文をお届けします。恋愛・仕事・金運など幅広く対応。まずはお気軽にご相談ください。'),
('ja', 'line_official', 'general', 'LINE公式向け告知文', 'いつもご利用ありがとうございます😊\nただいま鑑定のご予約を受付中です。恋愛・仕事・金運など、お好きなジャンルでご相談いただけます。ご希望の方はこのままメッセージをお送りください。'),

('vi', 'facebook', 'general', 'Bài đăng thu hút khách: ra mắt dịch vụ', 'Mình đã bắt đầu nhận xem bói rồi nhé 🔮\nTình duyên, công việc, tài lộc... bất kỳ điều gì bạn đang băn khoăn, mình đều luận giải tận tâm.\nAi cần tư vấn cứ nhắn tin cho mình nha ✨'),
('vi', 'messenger', 'general', 'Tin nhắn chào khách hàng mới', 'Chào bạn 👋 Cảm ơn bạn đã quan tâm đến dịch vụ xem bói của mình. Bạn có thể chia sẻ ngày sinh và nội dung muốn tư vấn, mình sẽ luận giải chi tiết giúp bạn nhé.'),
('vi', 'zalo', 'general', 'Bài đăng Zalo giới thiệu dịch vụ', 'Dịch vụ xem bói online đã sẵn sàng phục vụ bạn 🔮 Tình duyên - Công việc - Tài lộc, mình luận giải tận tình và dễ hiểu. Quan tâm thì nhắn Zalo cho mình nhé!'),

('en', 'facebook', 'general', 'Launch announcement post', 'I''ve started offering fortune readings 🔮\nLove, career, money — whatever you''re wondering about, I''ll give it a thoughtful, personal reading.\nFeel free to DM me if you''d like a reading ✨'),
('en', 'instagram', 'general', 'Everyday engagement post', 'Thank you to everyone who reached out for a reading today 🙏\nI love taking the time to understand each person''s situation.\nDM me anytime if something''s on your mind 🔮'),
('en', 'tiktok', 'general', 'TikTok caption', 'New to fortune reading and here to help you make sense of love, work, and money questions 🔮 Comment or DM me your question!'),

('zh', 'wechat', 'general', '公众号/朋友圈推广文案', '占卜解读服务正式开启🔮\n无论是恋爱、事业还是财运方面的困惑，都会为您用心解读。\n有需要的朋友欢迎随时私信咨询✨'),
('zh', 'xiaohongshu', 'general', '小红书笔记文案', '今天也收到了很多朋友的咨询，谢谢大家的信任🙏\n每一份解读我都会认真对待，希望能给到大家一些参考和方向。\n有困惑的话欢迎随时私信我🔮'),
('zh', 'douyin', 'general', '抖音文案', '新手占卜师上线啦🔮 恋爱、事业、财运，有任何疑问都可以留言或私信告诉我，认真解读每一条咨询～')
on conflict do nothing;

-- =========================================================
-- dictionary_terms (language, term, category, simple_explanation, usage_example, customer_friendly_phrase)
-- =========================================================

insert into dictionary_terms (language, term, category, simple_explanation, usage_example, customer_friendly_phrase) values
('ja', '命式', '総合運', '生年月日から導き出される、その人の生まれ持った性質を表す基本情報です。', '命式を見ると、あなたは物事を慎重に進めるタイプの傾向があります。', 'あなたが生まれ持った性格の土台のようなものです。'),
('ja', '運勢', '総合運', '今後の運の流れや傾向のことです。', '来月の運勢は、仕事運が上昇する傾向にあります。', 'これからの運の流れのことです。'),
('ja', '相性', '恋愛', '二人の関係性がどれだけ噛み合っているかを表す言葉です。', 'お二人の相性は、お互いを高め合える傾向があります。', '二人の相性がどのくらい合っているかということです。'),
('ja', '金運', '金運', 'お金にまつわる運の流れのことです。', '今月の金運は、堅実な支出を意識すると安定する傾向があります。', 'お金に関する運のことです。'),
('ja', '恋愛運', '恋愛', '恋愛面での運の流れのことです。', '恋愛運は今後、出会いが増える傾向にあります。', '恋愛に関する運のことです。'),
('ja', '結婚運', '結婚', '結婚に関する運の流れのことです。', '結婚運は、身近な人との関係を大切にすると良い流れになる傾向があります。', '結婚に関する運のことです。'),
('ja', '仕事運', '仕事', '仕事面での運の流れのことです。', '仕事運は、新しい挑戦をすることで良い方向に進む傾向があります。', 'お仕事に関する運のことです。'),
('ja', '大運', '総合運', '人生の中で数年〜十年単位で移り変わる大きな運の流れです。', '今は新しい大運に入り、変化が起きやすい時期の傾向があります。', '人生の中で数年ごとに変わる大きな運の流れです。'),
('ja', '年運', '総合運', 'その年ごとの運の流れのことです。', '今年の年運は、人間関係に動きが出やすい傾向があります。', 'その一年ごとの運のことです。'),
('ja', '五行', '総合運', '木・火・土・金・水の5つの要素で物事のバランスを見る考え方です。', '五行のバランスから、心身のケアを意識すると良い傾向が見えます。', '5つの要素で運気のバランスを見る考え方です。'),
('ja', '陰陽', '総合運', '物事を陰と陽の2つの側面から捉える考え方です。', '陰陽のバランスを見ると、休息の時期に入っている傾向があります。', '物事のバランスを陰と陽で見る考え方です。'),
('ja', '吉運', '総合運', '良い流れの運気のことです。', '来月は吉運が続く傾向にあります。', '良い運の流れのことです。'),
('ja', '注意期', '総合運', '慎重に過ごした方が良いとされる期間のことです。', '来月は注意期にあたるため、大きな決断は慎重に進めることをおすすめします。', '少し慎重に過ごすとよい時期のことです。'),

('vi', 'Tử vi', 'Vận mệnh tổng quát', 'Hệ thống luận giải vận mệnh dựa trên ngày giờ sinh của một người.', 'Qua tử vi có thể thấy bạn có xu hướng suy nghĩ thận trọng trước khi hành động.', 'Đây là cách xem vận mệnh dựa trên ngày sinh của bạn.'),
('vi', 'Phong thủy', 'Vận mệnh tổng quát', 'Cách sắp xếp không gian và môi trường sống để hài hòa với dòng năng lượng.', 'Điều chỉnh phong thủy trong nhà có thể giúp năng lượng lưu thông tốt hơn.', 'Đây là cách sắp xếp không gian sống để mang lại sự hài hòa.'),
('vi', 'Ngũ hành', 'Vận mệnh tổng quát', 'Năm yếu tố Kim - Mộc - Thủy - Hỏa - Thổ dùng để xem sự cân bằng trong cuộc sống.', 'Nhìn vào ngũ hành, có xu hướng bạn cần chú ý chăm sóc sức khỏe nhiều hơn.', 'Đây là 5 yếu tố dùng để xem sự cân bằng vận mệnh của bạn.'),
('vi', 'Âm dương', 'Vận mệnh tổng quát', 'Cách nhìn sự vật qua hai mặt đối lập nhưng bổ sung cho nhau.', 'Cân bằng âm dương cho thấy đây là thời điểm bạn nên nghỉ ngơi nhiều hơn.', 'Đây là cách xem sự cân bằng giữa hai mặt của cuộc sống.'),
('vi', 'Cung mệnh', 'Vận mệnh tổng quát', 'Cung chính thể hiện tính cách và vận mệnh cốt lõi của một người.', 'Cung mệnh của bạn có xu hướng thiên về sự ổn định và kiên trì.', 'Đây là phần thể hiện tính cách cốt lõi của bạn.'),
('vi', 'Vận mệnh', 'Vận mệnh tổng quát', 'Dòng chảy vận may nói chung trong cuộc sống.', 'Vận mệnh trong thời gian tới có xu hướng thuận lợi hơn nếu bạn giữ vững tinh thần tích cực.', 'Đây là dòng chảy may mắn nói chung trong cuộc sống của bạn.'),
('vi', 'Tình duyên', 'Tình duyên', 'Vận về tình cảm, các mối quan hệ yêu đương.', 'Tình duyên của bạn có xu hướng khởi sắc nếu bạn cởi mở hơn trong giao tiếp.', 'Đây là vận liên quan đến tình cảm của bạn.'),
('vi', 'Tài lộc', 'Tài lộc', 'Vận về tiền bạc và của cải.', 'Tài lộc tháng này có xu hướng ổn định nếu bạn chi tiêu hợp lý.', 'Đây là vận liên quan đến tiền bạc của bạn.'),
('vi', 'Công danh', 'Công việc', 'Vận về sự nghiệp và thành tựu trong công việc.', 'Công danh có xu hướng thuận lợi hơn nếu bạn chủ động thử thách bản thân.', 'Đây là vận liên quan đến sự nghiệp của bạn.'),
('vi', 'Hôn nhân', 'Hôn nhân', 'Vận liên quan đến việc kết hôn và đời sống vợ chồng.', 'Hôn nhân có xu hướng thuận lợi nếu hai bên cùng trân trọng mối quan hệ.', 'Đây là vận liên quan đến hôn nhân của bạn.'),
('vi', 'Gia đạo', 'Gia đình', 'Vận liên quan đến gia đình và các mối quan hệ trong nhà.', 'Gia đạo có xu hướng êm ấm hơn nếu bạn dành nhiều thời gian cho gia đình.', 'Đây là vận liên quan đến gia đình của bạn.'),
('vi', 'Quý nhân', 'Vận mệnh tổng quát', 'Người mang lại may mắn, sự giúp đỡ trong cuộc sống của bạn.', 'Có xu hướng xuất hiện quý nhân giúp đỡ bạn trong thời gian tới.', 'Đây là người có thể mang lại may mắn và sự giúp đỡ cho bạn.'),
('vi', 'Tiểu nhân', 'Vận mệnh tổng quát', 'Người có thể gây khó khăn hoặc cản trở trong cuộc sống của bạn.', 'Nên thận trọng hơn trong giao tiếp để tránh gặp tiểu nhân.', 'Đây là người có thể mang đến một số rắc rối nhỏ, nên bạn hãy cẩn thận hơn.'),
('vi', 'Đại vận', 'Vận mệnh tổng quát', 'Chu kỳ vận mệnh lớn kéo dài nhiều năm trong cuộc đời.', 'Bạn đang bước vào một đại vận mới, có xu hướng gặp nhiều thay đổi.', 'Đây là chu kỳ vận mệnh lớn kéo dài nhiều năm.'),
('vi', 'Tiểu vận', 'Vận mệnh tổng quát', 'Chu kỳ vận mệnh nhỏ hơn, thường tính theo từng năm.', 'Tiểu vận năm nay có xu hướng thuận lợi về công việc.', 'Đây là chu kỳ vận mệnh nhỏ tính theo từng năm.'),
('vi', 'Tương hợp', 'Tình duyên', 'Sự hòa hợp giữa hai người trong một mối quan hệ.', 'Độ tương hợp giữa hai bạn có xu hướng khá cao.', 'Đây là mức độ hợp nhau giữa hai người.'),
('vi', 'Xung khắc', 'Tình duyên', 'Sự không hòa hợp hoặc mâu thuẫn giữa hai người.', 'Có một vài điểm xung khắc nhỏ, nhưng có thể điều chỉnh qua giao tiếp.', 'Đây là những điểm chưa hợp nhau giữa hai người, có thể cải thiện được.'),

('en', 'Fortune reading', 'General fortune', 'A general term for an interpretation of someone''s tendencies and future based on birth information.', 'This fortune reading suggests a tendency toward steady, thoughtful decision-making.', 'This is an interpretation of your tendencies and possible future.'),
('en', 'Compatibility', 'Love', 'How well two people''s tendencies align with each other in a relationship.', 'Your compatibility shows a tendency to bring out the best in each other.', 'This describes how well you and the other person tend to get along.'),
('en', 'Love luck', 'Love', 'The general flow of fortune related to romance.', 'Your love luck shows a tendency toward more new encounters ahead.', 'This is the flow of fortune related to romance.'),
('en', 'Career luck', 'Work', 'The general flow of fortune related to work and career.', 'Career luck suggests that taking on new challenges may lead to good outcomes.', 'This is the flow of fortune related to your work.'),
('en', 'Financial luck', 'Money', 'The general flow of fortune related to money.', 'Financial luck this month suggests stability if spending is kept steady.', 'This is the flow of fortune related to money.'),
('en', 'Life cycle', 'General fortune', 'A longer-term pattern of fortune that spans several years.', 'You appear to be entering a new life cycle, which tends to bring more change.', 'This is a longer stretch of fortune that shapes several years at a time.'),
('en', 'Energy balance', 'General fortune', 'A way of viewing balance between complementary forces in one''s life.', 'Your energy balance suggests this may be a good time to focus on rest.', 'This describes the balance between different forces shaping your life.'),
('en', 'Relationship tendency', 'Love', 'A general pattern describing how a relationship tends to develop.', 'The relationship tendency here points toward gradual, steady closeness.', 'This describes the general direction your relationship tends to move in.'),

('zh', '运势', '总运', '基于出生信息推算出的整体运气走向。', '从运势来看，您有稳扎稳打、谨慎行事的倾向。', '这是关于您整体运气走向的解读。'),
('zh', '姻缘', '恋爱', '与恋爱、婚姻相关的缘分与运势。', '您的姻缘运有逐渐好转的倾向。', '这是关于您恋爱缘分的运势。'),
('zh', '财运', '金运', '与金钱相关的运势走向。', '这个月的财运在合理消费的情况下有稳定的倾向。', '这是关于您金钱方面的运势。'),
('zh', '事业运', '工作', '与工作、事业相关的运势走向。', '事业运显示，主动挑战新事物有望带来好的结果。', '这是关于您事业方面的运势。'),
('zh', '婚姻', '婚姻', '与结婚、夫妻生活相关的运势。', '婚姻运势显示，双方共同用心经营会更顺利。', '这是关于您婚姻方面的运势。'),
('zh', '相合', '恋爱', '两个人之间契合、相配的程度。', '你们两人的相合度显示出较高的契合倾向。', '这是指两人之间的契合程度。'),
('zh', '相冲', '恋爱', '两个人之间存在的一些摩擦或不协调之处。', '虽然存在一些相冲之处，但通过沟通可以逐渐改善。', '这是指两人之间尚未完全契合、但可以改善的地方。'),
('zh', '五行', '总运', '金木水火土五种元素，用来看整体运势的平衡。', '从五行来看，您有需要多留意身心健康的倾向。', '这是用五种元素来看运势平衡的方式。'),
('zh', '阴阳', '总运', '将事物分为阴与阳两个相互补充的方面来看待。', '从阴阳平衡来看，现在似乎是适合多休息的时期。', '这是从两个相互补充的角度看待运势平衡的方式。'),
('zh', '贵人', '总运', '能在生活中给予您帮助和好运的人。', '近期有出现贵人相助的倾向。', '这是指可能会在关键时刻给您带来帮助的人。'),
('zh', '小人', '总运', '可能给您带来一些小麻烦或阻碍的人。', '近期人际交往中建议多留意，以避免小人带来的困扰。', '这是指可能带来一些小麻烦、需要多加留意的人。')
on conflict do nothing;
