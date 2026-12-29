/* A2. n: 100 câu nhại. l: 20 nhóm chức năng; mỗi nhóm có 5 mẫu câu (mẫu|khi dùng|ví dụ|Việt=Anh|Việt=Anh) rồi 5 tình huống (tên|vai|câu mở đầu).
   Mỗi tình huống là một bài học, dùng 3 trong 5 mẫu của nhóm. Vị trí dòng là mã bài: chỉ sửa tại chỗ. */
(window.BAI={}).A2={n:`I work in a small office near the station.
My brother is a teacher at a primary school.
We have lunch together every Friday.
I am looking for my keys.
Do you want to come with us?
There is a good café next to the bank.
I did not sleep well last night.
She can speak three languages.
How much is this blue shirt?
I am going to visit my parents tomorrow.
The bus was very late this morning.
Please turn off the lights when you leave.
I have never eaten this fruit before.
What do you usually do after work?
He was watching television when I called.
It is too hot to walk outside.
I need to buy some bread and eggs.
Our train leaves in twenty minutes.
Can I pay by card?
My sister is taller than me.
I forgot to bring my umbrella.
Where did you buy those shoes?
They are building a new school in our town.
I would like a table for two, please.
You should drink more water.
We lived in a small village when I was young.
The film was funny but a little long.
Is there a pharmacy near here?
I am not hungry at the moment.
Let us meet in front of the cinema.
He always forgets my birthday.
This is the best soup in the city.
I have to finish this before lunch.
Could you speak more slowly, please?
We are having a party on Saturday night.
My phone is almost out of battery.
Do you know what time the shop closes?
She started her new job last week.
I like reading before I go to bed.
There were a lot of people at the market.
You can leave your bag here.
I will send you a message later.
The weather is getting colder.
How long does it take to get there?
I would rather stay at home tonight.
He does not like spicy food.
We took a lot of photos on our trip.
My room is small but very bright.
Have you finished your homework yet?
I am sorry, I did not hear you.
Turn left at the traffic lights.
She is wearing a long green dress.
I usually go to work by motorbike.
It was raining all day yesterday.
Can you show me how to use it?
I think this one is cheaper.
We need two more chairs for the meeting.
My father cooks better than my mother.
What are you doing this weekend?
The children are playing in the garden.
I lost my wallet on the way home.
It is easy to make this cake.
You must not park your car here.
I met an old friend at the supermarket.
Would you like something to drink?
He has worked here for five years.
The museum is closed on Mondays.
I am trying to learn ten new words a day.
Our hotel was close to the beach.
Please write your name at the top.
I have a headache, so I am going home.
Which colour do you like best?
There is not enough milk for everyone.
She goes swimming twice a week.
We are waiting for the next bus.
I bought this watch for my husband.
Did you have a good time at the party?
My grandparents live in the countryside.
The shop on the corner sells fresh fish.
I am a little nervous about the test.
Can you help me carry this box?
He drives too fast.
It is not far from here.
I want to change some money.
We had to wait for an hour.
Do you prefer tea or coffee?
The lift is not working today.
I hope you feel better soon.
She called you while you were out.
My favourite season is autumn.
You do not have to come early.
I am going to cook dinner tonight.
What does this word mean?
There are three bedrooms and a small kitchen.
He fell off his bike but he is fine.
We usually have breakfast at seven.
I cannot find my glasses anywhere.
Your English is getting better.
Take this medicine after meals.
Thank you for helping me yesterday.`,
l:`# Giới thiệu bản thân
I am from…|Nói quê quán|I am from Hue.|Tôi đến từ Việt Nam.=I am from Vietnam.|Tôi đến từ một thị trấn nhỏ.=I am from a small town.
I work as…|Nói nghề nghiệp|I work as a nurse.|Tôi làm kế toán.=I work as an accountant.|Tôi làm giáo viên.=I work as a teacher.
I have been here for…|Nói đã ở đây bao lâu|I have been here for a week.|Tôi ở đây được hai tháng rồi.=I have been here for two months.|Tôi ở đây được ba ngày rồi.=I have been here for three days.
In my free time, I…|Nói sở thích|In my free time, I read.|Lúc rảnh tôi chơi bóng đá.=In my free time, I play football.|Lúc rảnh tôi nấu ăn.=In my free time, I cook.
Nice to meet you. I am…|Chào khi mới gặp|Nice to meet you. I am Lan.|Rất vui được gặp bạn. Tôi là người mới ở đây.=Nice to meet you. I am new here.|Rất vui được gặp bạn. Tôi là bạn của Tom.=Nice to meet you. I am a friend of Tom.
Ngày đầu ở lớp tiếng Anh|an English teacher on the first day of class. The learner is a new student|Welcome to the class! Can you tell me about yourself?
Làm quen ở bữa tiệc|a friendly guest at a birthday party. The learner is another guest|Hi! I do not think we have met. Who do you know here?
Gặp hàng xóm mới|a neighbour who lives next door. The learner has just moved in|Hello! Are you the new neighbour?
Ngày đầu ở công ty|a colleague at a new office. The learner is starting work today|Good morning! Are you our new colleague?
Bắt chuyện trên tàu|a traveller sitting next to the learner on a train|Hello. Is this your first time on this train?
# Gọi đồ ăn, đồ uống
I would like…, please.|Gọi món lịch sự|I would like a coffee, please.|Cho tôi một bát súp.=I would like a bowl of soup, please.|Cho tôi hai chai nước.=I would like two bottles of water, please.
Can I have…?|Xin một thứ gì|Can I have the menu?|Cho tôi hóa đơn được không?=Can I have the bill?|Cho tôi thêm một cái thìa được không?=Can I have another spoon?
What is in…?|Hỏi thành phần món|What is in this salad?|Trong món súp này có gì?=What is in this soup?|Trong bánh sandwich có gì?=What is in the sandwich?
…without…, please.|Yêu cầu bỏ bớt thứ gì|Tea without sugar, please.|Cho cà phê không sữa.=Coffee without milk, please.|Cho một bánh mì kẹp không hành.=A burger without onions, please.
Do you have any…?|Hỏi quán có món gì|Do you have any cake?|Quán có nước ép tươi không?=Do you have any fresh juice?|Quán có món chay không?=Do you have any vegetarian food?
Ở quán cà phê|a café worker. The learner is a customer|Hi there! What can I get you?
Ở nhà hàng|a waiter. The learner is having dinner|Good evening. Are you ready to order?
Quầy đồ ăn nhanh|a worker at a fast food counter. The learner is hungry|Hello! Is this for here or to take away?
Gọi món qua điện thoại|a pizza shop worker on the phone. The learner wants a delivery|Hello, City Pizza. What would you like?
Bữa sáng ở khách sạn|a hotel breakfast waiter. The learner is a guest|Good morning! Would you like something hot?
# Mua quần áo
I am looking for…|Nói mình cần tìm gì|I am looking for a black jacket.|Tôi đang tìm một chiếc váy.=I am looking for a dress.|Tôi đang tìm giày đi mưa.=I am looking for rain boots.
Do you have this in…?|Hỏi cỡ hoặc màu khác|Do you have this in blue?|Cái này có cỡ lớn hơn không?=Do you have this in a bigger size?|Cái này có màu trắng không?=Do you have this in white?
Can I try…on?|Xin thử đồ|Can I try this on?|Tôi thử cái áo khoác này được không?=Can I try this coat on?|Tôi thử đôi này được không?=Can I try these on?
It is too…|Nói không vừa|It is too small.|Nó dài quá.=It is too long.|Nó đắt quá.=It is too expensive.
I will take…|Quyết định mua|I will take this one.|Tôi sẽ lấy cái màu đỏ.=I will take the red one.|Tôi sẽ lấy cả hai.=I will take both.
Mua áo khoác|a shop assistant in a clothes shop. The learner wants a coat|Hello! Can I help you?
Mua giày|a shoe shop assistant. The learner needs new shoes|Hi! What kind of shoes do you need?
Mua quà cho mẹ|a shop assistant. The learner wants clothes as a gift for their mother|Good afternoon. Are you shopping for a present?
Đi chợ đồ cũ|a seller at a second-hand market. The learner is looking around|Everything is cheap today! Do you like anything?
Mua đồ cho đám cưới|a shop assistant. The learner needs clothes for a wedding|Hello! Is it for a special day?
# Hỏi đường
How do I get to…?|Hỏi cách đi đến đâu đó|How do I get to the station?|Đi đến bảo tàng bằng cách nào?=How do I get to the museum?|Đi đến bến xe buýt bằng cách nào?=How do I get to the bus stop?
Is there a…near here?|Hỏi gần đây có gì không|Is there a bank near here?|Gần đây có siêu thị không?=Is there a supermarket near here?|Gần đây có bệnh viện không?=Is there a hospital near here?
How far is it to…?|Hỏi khoảng cách|How far is it to the beach?|Đến trung tâm bao xa?=How far is it to the city centre?|Đến khách sạn bao xa?=How far is it to the hotel?
Is it better to…or…?|Hỏi nên chọn cách nào|Is it better to walk or take a bus?|Nên đi taxi hay tàu điện ngầm?=Is it better to take a taxi or the metro?|Nên rẽ trái hay đi thẳng?=Is it better to turn left or go straight?
So I need to…, right?|Kiểm tra lại chỉ dẫn|So I need to turn right, right?|Vậy tôi cần qua cầu, đúng không?=So I need to cross the bridge, right?|Vậy tôi cần xuống ở trạm tiếp theo, đúng không?=So I need to get off at the next stop, right?
Lạc trong thành phố|a local person on the street. The learner is lost|Hello, you look lost. Do you need help?
Tìm nhà ga|a police officer. The learner needs the train station|Good morning. What are you looking for?
Trong bệnh viện lớn|a worker at a hospital information desk. The learner is visiting a friend|Hello. Where would you like to go?
Tìm khách sạn ban đêm|a shop owner. The learner cannot find their hotel|Hi! We are closing soon, but can I help you?
Trong khuôn viên đại học|a student at a big university. The learner is a visitor|Hey, are you looking for a classroom?
# Hẹn gặp bạn bè
Would you like to…?|Mời ai làm gì|Would you like to see a film?|Bạn có muốn đi ăn tối không?=Would you like to go out for dinner?|Bạn có muốn chơi quần vợt không?=Would you like to play tennis?
Are you free on…?|Hỏi thời gian rảnh|Are you free on Sunday?|Tối thứ Sáu bạn có rảnh không?=Are you free on Friday evening?|Sáng thứ Bảy bạn có rảnh không?=Are you free on Saturday morning?
Let us meet at…|Đề nghị chỗ, giờ gặp|Let us meet at the café.|Mình gặp nhau lúc bảy giờ nhé.=Let us meet at seven.|Mình gặp nhau ở công viên nhé.=Let us meet at the park.
Sorry, I cannot. I have to…|Từ chối và nêu lý do|Sorry, I cannot. I have to work.|Xin lỗi, tôi không đi được. Tôi phải học bài.=Sorry, I cannot. I have to study.|Xin lỗi, tôi không đi được. Tôi phải thăm bà.=Sorry, I cannot. I have to visit my grandmother.
How about…?|Gợi ý phương án khác|How about tomorrow?|Thế tuần sau thì sao?=How about next week?|Thế quán mới thì sao?=How about the new restaurant?
Rủ đi xem phim|a friend who likes films but is quite busy|Hey! What are you doing this weekend?
Hẹn cà phê|an old friend who has just come back to town|Hi! I am back in town. Can we meet?
Rủ tập thể thao|a colleague who wants to do more sport|I need more exercise. Do you do any sport?
Lên lịch học nhóm|a classmate who is worried about the exam|The exam is next week! Shall we study together?
Mời đến nhà ăn tối|a new neighbour. The learner wants to invite them for dinner|Hi! Thank you for your message. What is happening?
# Nói về thói quen hằng ngày
I usually…|Nói việc thường làm|I usually get up at six.|Tôi thường ăn sáng ở nhà.=I usually have breakfast at home.|Tôi thường đi bộ đi làm.=I usually walk to work.
I never…|Nói việc không bao giờ làm|I never drink coffee.|Tôi không bao giờ thức khuya.=I never stay up late.|Tôi không bao giờ ăn trưa một mình.=I never eat lunch alone.
…times a week|Nói số lần|I swim three times a week.|Tôi chạy bộ bốn lần một tuần.=I run four times a week.|Tôi nấu ăn năm lần một tuần.=I cook five times a week.
Before I…, I…|Nói việc làm trước|Before I sleep, I read.|Trước khi đi làm, tôi cho mèo ăn.=Before I go to work, I feed my cat.|Trước khi ăn, tôi rửa tay.=Before I eat, I wash my hands.
It takes me…to…|Nói mất bao lâu|It takes me an hour to cook.|Tôi mất hai mươi phút để đến trường.=It takes me twenty minutes to get to school.|Tôi mất mười phút để tắm.=It takes me ten minutes to have a shower.
Buổi sáng của bạn|a friend who always gets up late|I am always late in the morning. What about you?
Phỏng vấn cho báo trường|a student writing about daily life for a school newspaper|Hi! Can I ask you about your normal day?
Gặp huấn luyện viên|a fitness coach meeting the learner for the first time|Welcome! First, tell me about your day.
Bạn cùng phòng mới|a new flatmate who wants to know the learner's habits|We are living together now! What time do you get up?
Cuối tuần của bạn|a colleague having coffee with the learner|My weekends are so boring. What do you do?
# Nhờ giúp đỡ
Can you help me with…?|Nhờ giúp việc gì|Can you help me with my bag?|Bạn giúp tôi bài tập này được không?=Can you help me with this exercise?|Bạn giúp tôi bữa tối được không?=Can you help me with dinner?
Could you…, please?|Nhờ lịch sự|Could you open the door, please?|Bạn đóng cửa sổ giúp tôi nhé?=Could you close the window, please?|Bạn chờ một phút nhé?=Could you wait a minute, please?
I do not know how to…|Nói mình không biết làm|I do not know how to swim.|Tôi không biết dùng máy này.=I do not know how to use this machine.|Tôi không biết sửa nó.=I do not know how to fix it.
Can you show me…?|Nhờ chỉ cho xem|Can you show me the room?|Bạn chỉ cho tôi cách làm được không?=Can you show me how to do it?|Bạn chỉ cho tôi trên bản đồ được không?=Can you show me on the map?
Thank you for…|Cảm ơn vì điều gì|Thank you for your help.|Cảm ơn bạn đã đợi.=Thank you for waiting.|Cảm ơn lời khuyên của bạn.=Thank you for your advice.
Máy in bị hỏng|a helpful colleague. The learner cannot use the printer|You look unhappy. Is something wrong?
Vali quá nặng|a kind person at a train station. The learner has a heavy suitcase|Hello. That looks heavy!
Máy bán vé|a station worker. The learner cannot buy a ticket from the machine|Hi. Is the machine working?
Bài tập khó|a classmate who is good at maths. The learner has a difficult exercise|Have you finished the homework?
Nấu món mới|a friend who cooks well. The learner is trying a new dish|Something smells interesting! What are you making?
# Ở khách sạn
I have a booking for…|Nói mình đã đặt phòng|I have a booking for tonight.|Tôi đã đặt phòng cho hai người.=I have a booking for two people.|Tôi đã đặt phòng ba đêm.=I have a booking for three nights.
What time is…?|Hỏi giờ của dịch vụ|What time is breakfast?|Mấy giờ trả phòng?=What time is check-out?|Bữa tối lúc mấy giờ?=What time is dinner?
There is no…in my room.|Báo thiếu đồ|There is no towel in my room.|Phòng tôi không có nước nóng.=There is no hot water in my room.|Phòng tôi không có chăn.=There is no blanket in my room.
Does the room have…?|Hỏi tiện nghi|Does the room have a bath?|Phòng có ban công không?=Does the room have a balcony?|Phòng có tủ lạnh không?=Does the room have a fridge?
Can I leave…here?|Xin gửi đồ|Can I leave my bag here?|Tôi để vali ở đây được không?=Can I leave my suitcase here?|Tôi để chìa khóa ở đây được không?=Can I leave my key here?
Nhận phòng|a hotel receptionist. The learner is checking in|Good evening! Welcome to the Garden Hotel.
Phòng có vấn đề|a hotel receptionist. The learner has a problem with the room|Reception, good evening. How can I help?
Trả phòng sớm|a hotel receptionist. The learner is leaving and has a late flight|Good morning! Are you checking out today?
Gọi điện đặt phòng|a hotel worker on the phone. The learner wants a room|Sea View Hotel, hello. Do you need a room?
Nhà nghỉ nhỏ ở quê|the owner of a small guest house. The learner has just arrived|Welcome! You found us. How was the road?
# Đi khám, mua thuốc
I have a…|Nói triệu chứng|I have a cough.|Tôi bị đau đầu.=I have a headache.|Tôi bị sốt.=I have a fever.
My…hurts.|Nói chỗ đau|My back hurts.|Đầu gối tôi đau.=My knee hurts.|Họng tôi đau.=My throat hurts.
It started…|Nói bắt đầu khi nào|It started yesterday.|Nó bắt đầu từ sáng nay.=It started this morning.|Nó bắt đầu hai ngày trước.=It started two days ago.
How often should I…?|Hỏi số lần nên làm|How often should I take it?|Tôi nên uống thuốc này bao lâu một lần?=How often should I take this medicine?|Tôi nên thay băng bao lâu một lần?=How often should I change the bandage?
Do I need to…?|Hỏi có cần không|Do I need to stay at home?|Tôi có cần quay lại không?=Do I need to come back?|Tôi có cần làm xét nghiệm không?=Do I need to have a test?
Ở phòng khám|a doctor. The learner is a patient|Hello, please sit down. What is the matter?
Ở hiệu thuốc|a pharmacist. The learner feels ill|Hi. You do not look well. How can I help?
Gọi điện xin nghỉ ốm|a manager. The learner is ill and calls the office|Hello? You are calling early today!
Đau răng|a dentist. The learner has a problem with a tooth|Good morning. Please open your mouth. Where is the pain?
Bị ngã khi chơi thể thao|a school nurse. The learner fell during a game|Oh dear! What happened to you?
# Kể chuyện đã qua
Last…, I…|Kể việc lần trước|Last week, I saw a play.|Tháng trước tôi mua xe đạp.=Last month, I bought a bike.|Tối qua tôi về nhà muộn.=Last night, I came home late.
When I was…, I…|Kể khi còn nhỏ|When I was six, I had a dog.|Khi còn nhỏ, tôi sống ở quê.=When I was young, I lived in the countryside.|Khi mười tuổi, tôi học bơi.=When I was ten, I learned to swim.
First…, then…|Kể theo thứ tự|First we ate, then we danced.|Đầu tiên chúng tôi đi bộ, sau đó bắt xe buýt.=First we walked, then we took a bus.|Đầu tiên tôi dọn nhà, sau đó tôi ngủ.=First I cleaned the house, then I slept.
It was…, but…|Kể điều trái ngược|It was cold, but we were happy.|Đồ ăn đắt nhưng rất ngon.=The food was expensive, but it was very good.|Trời mưa nhưng chúng tôi vẫn đi.=It was raining, but we went.
I felt…because…|Kể cảm xúc|I felt sad because I lost it.|Tôi thấy mệt vì đi bộ nhiều.=I felt tired because I walked a lot.|Tôi thấy vui vì gặp bạn bè.=I felt happy because I met my friends.
Cuối tuần vừa rồi|a colleague on Monday morning|Good morning! How was your weekend?
Kỳ nghỉ của bạn|a friend who wants holiday ideas|You are back! Tell me about your holiday.
Tuổi thơ|a friend looking at old photos with the learner|Look at this photo! Is this you as a child?
Một ngày xui xẻo|a friend who sees that the learner is upset|You look tired. Did you have a bad day?
Bữa tiệc hôm qua|a friend who missed the party|I could not come to the party. What did I miss?
# Nói về kế hoạch
I am going to…|Nói dự định|I am going to learn French.|Tôi sẽ thăm bạn tôi.=I am going to visit my friend.|Tôi sẽ mua xe mới.=I am going to buy a new car.
I hope to…|Nói mong muốn|I hope to pass the test.|Tôi mong tìm được việc tốt.=I hope to find a good job.|Tôi mong gặp lại bạn.=I hope to see you again.
I might…|Nói điều chưa chắc|I might stay at home.|Có thể tôi sẽ đi biển.=I might go to the beach.|Có thể tôi sẽ đến muộn.=I might be late.
After that, I will…|Nói bước tiếp theo|After that, I will rest.|Sau đó tôi sẽ gọi cho bạn.=After that, I will call you.|Sau đó tôi sẽ về nhà.=After that, I will go home.
I need to…first.|Nói việc cần làm trước|I need to save money first.|Tôi cần hỏi sếp trước.=I need to ask my boss first.|Tôi cần ăn trước.=I need to eat first.
Kế hoạch cuối tuần|a friend who wants to do something together|It is nearly the weekend! Any plans?
Kế hoạch năm mới|a colleague talking about the new year|Happy New Year! What do you want to do this year?
Chuyển đến thành phố mới|a friend. The learner is moving to another city|I heard you are leaving! Is it true?
Sau khi học xong|a teacher. The learner will finish the course soon|The course ends next month. What will you do then?
Chuẩn bị tiệc sinh nhật|a family member helping with a birthday party|The party is on Saturday! What do we need to do?
# Mô tả người và đồ vật
He is…and has…|Tả ngoại hình|He is tall and has short hair.|Cô ấy trẻ và có mắt nâu.=She is young and has brown eyes.|Ông ấy già và có râu.=He is old and has a beard.
It looks like…|Tả giống cái gì|It looks like a box.|Nó trông giống quả bóng.=It looks like a ball.|Nó trông giống quyển sách nhỏ.=It looks like a small book.
It is made of…|Tả chất liệu|It is made of glass.|Nó làm bằng gỗ.=It is made of wood.|Nó làm bằng da.=It is made of leather.
You use it to…|Tả công dụng|You use it to cut paper.|Bạn dùng nó để mở chai.=You use it to open bottles.|Bạn dùng nó để nấu cơm.=You use it to cook rice.
…is wearing…|Tả trang phục|She is wearing a hat.|Anh ấy đang mặc áo xanh lá.=He is wearing a green shirt.|Cô ấy đang đeo kính.=She is wearing glasses.
Mất túi xách|a worker at a lost property office. The learner lost a bag|Hello. What did you lose?
Đón người ở sân bay|a driver who will pick up the learner's friend at the airport|I am at the airport. What does your friend look like?
Quên tên đồ vật|a shop assistant. The learner forgot the English name of a thing|Hi! What are you looking for?
Trò chơi đoán người|a friend playing a guessing game about famous people|Think of a famous person and describe them!
Tìm em bé đi lạc|a security guard in a shopping centre. The learner is looking for a child|Do not worry, we will help. Who are you looking for?
# So sánh và lựa chọn
…is…than…|So sánh hai thứ|The train is faster than the bus.|Cái này rẻ hơn cái kia.=This one is cheaper than that one.|Hôm nay lạnh hơn hôm qua.=Today is colder than yesterday.
I like…better.|Nói thích thứ nào hơn|I like the first one better.|Tôi thích trà hơn.=I like tea better.|Tôi thích phòng nhỏ hơn.=I like the small room better.
…is the most…|Nói cái nhất|This is the most useful app.|Đây là quyển sách thú vị nhất.=This is the most interesting book.|Đó là thành phố đẹp nhất.=That is the most beautiful city.
Both…are…|Nói điểm chung|Both rooms are nice.|Cả hai điện thoại đều tốt.=Both phones are good.|Cả hai quán đều gần.=Both restaurants are near.
I think we should choose…|Đưa ra lựa chọn|I think we should choose this one.|Tôi nghĩ ta nên chọn khách sạn rẻ hơn.=I think we should choose the cheaper hotel.|Tôi nghĩ ta nên chọn màu xanh.=I think we should choose the blue one.
Chọn điện thoại|a phone shop assistant with two phones to show|We have two popular phones. Which one do you like?
Chọn điểm du lịch|a friend planning a holiday with the learner|The beach or the mountains? Help me choose!
Chọn căn hộ|a friend who will share a flat with the learner|We saw two flats today. What do you think?
Chọn thú cưng|a family member. You want to get a pet together|I want a cat, but you want a dog. Let us talk!
Chọn quà chung|a colleague buying a gift together with the learner|We need a gift for our boss. A book or a cup?
# Xin lỗi và giải thích
I am sorry for…|Xin lỗi về việc gì|I am sorry for the mistake.|Tôi xin lỗi vì đến muộn.=I am sorry for being late.|Tôi xin lỗi vì tiếng ồn.=I am sorry for the noise.
I did not mean to…|Nói không cố ý|I did not mean to hurt you.|Tôi không cố ý làm vỡ nó.=I did not mean to break it.|Tôi không cố ý đánh thức bạn.=I did not mean to wake you.
I forgot to…|Nói mình quên|I forgot to call you.|Tôi quên mang tiền.=I forgot to bring money.|Tôi quên khóa cửa.=I forgot to lock the door.
I will…again.|Hứa làm lại|I will try again.|Tôi sẽ kiểm tra lại.=I will check it again.|Tôi sẽ gửi lại.=I will send it again.
It will not happen again.|Hứa không lặp lại|Sorry. It will not happen again.|Tôi hiểu. Việc đó sẽ không xảy ra nữa.=I understand. It will not happen again.|Tôi hứa việc đó sẽ không xảy ra nữa.=I promise it will not happen again.
Đi làm muộn|a manager who is a little angry. The learner is late|It is half past nine. Where were you?
Quên sinh nhật bạn|a close friend. The learner forgot their birthday|Do you know what day it was yesterday?
Làm vỡ cốc|a friend at home. The learner broke a cup|What was that noise in the kitchen?
Nhạc quá to|a neighbour who cannot sleep. The learner is having a party|Hello. Do you know what time it is?
Chưa làm bài tập|a teacher. The learner did not do the homework|Good morning. Can I see your homework?
# Khuyên bảo
You should…|Khuyên nên làm|You should see a doctor.|Bạn nên ngủ sớm hơn.=You should go to bed earlier.|Bạn nên hỏi giáo viên.=You should ask your teacher.
You should not…|Khuyên không nên|You should not work so late.|Bạn không nên ăn nhiều đường.=You should not eat a lot of sugar.|Bạn không nên lái xe khi mệt.=You should not drive when you are tired.
Why do you not…?|Gợi ý nhẹ nhàng|Why do you not call her?|Sao bạn không nghỉ một chút?=Why do you not take a break?|Sao bạn không thử lại?=Why do you not try again?
Try to…|Khuyên cố gắng|Try to relax.|Hãy cố uống nhiều nước.=Try to drink a lot of water.|Hãy cố nói chậm.=Try to speak slowly.
It is a good idea to…|Nói đó là ý hay|It is a good idea to book early.|Nên mang theo áo khoác.=It is a good idea to bring a jacket.|Nên viết ra giấy.=It is a good idea to write it down.
Bạn bị mất ngủ|a friend who cannot sleep well|I am so tired. I never sleep well.
Bạn muốn học tiếng Anh|a friend who wants to improve their English|Your English is good! How can I get better?
Bạn sắp phỏng vấn|a friend who has a job interview tomorrow|My interview is tomorrow and I am so nervous!
Khách đến thăm quê bạn|a tourist coming to the learner's country for the first time|I am visiting your country next month. Any advice?
Bạn cãi nhau với đồng nghiệp|a friend who had a problem at work|I had a fight with a colleague today.
# Mua vé và đi lại
A ticket to…, please.|Mua vé|A ticket to London, please.|Cho một vé đến sân bay.=A ticket to the airport, please.|Cho hai vé đến trung tâm.=Two tickets to the city centre, please.
What time does…leave?|Hỏi giờ khởi hành|What time does the train leave?|Chuyến xe buýt cuối chạy lúc mấy giờ?=What time does the last bus leave?|Chuyến tàu tiếp theo chạy lúc mấy giờ?=What time does the next train leave?
Do I have to change…?|Hỏi có phải đổi tuyến|Do I have to change trains?|Tôi có phải đổi xe buýt không?=Do I have to change buses?|Tôi có phải đổi máy bay không?=Do I have to change planes?
Which…goes to…?|Hỏi tuyến nào|Which bus goes to the park?|Chuyến tàu nào đi bãi biển?=Which train goes to the beach?|Xe buýt nào đi bệnh viện?=Which bus goes to the hospital?
I missed…|Nói bị lỡ|I missed my bus.|Tôi bị lỡ chuyến bay.=I missed my flight.|Tôi bị lỡ trạm.=I missed my stop.
Mua vé tàu|a ticket seller at a train station|Next, please! Where are you going?
Trên xe buýt|a bus driver. The learner is not sure about the bus|Good morning! Are you getting on?
Lỡ chuyến bay|an airline worker. The learner arrived too late|I am sorry, that flight has closed.
Đi taxi|a taxi driver who likes to talk|Hello! Where to?
Quầy thông tin du lịch|a tourist information worker. The learner wants a day trip|Welcome! Would you like to see our region?
# Nói thích và không thích
I really like…|Nói rất thích|I really like this song.|Tôi rất thích bơi.=I really like swimming.|Tôi rất thích món Ý.=I really like Italian food.
I do not like…very much.|Nói không thích lắm|I do not like fish very much.|Tôi không thích thời tiết lạnh lắm.=I do not like cold weather very much.|Tôi không thích mua sắm lắm.=I do not like shopping very much.
I prefer…to…|Nói thích hơn|I prefer cats to dogs.|Tôi thích sách hơn phim.=I prefer books to films.|Tôi thích buổi sáng hơn buổi tối.=I prefer mornings to evenings.
I am interested in…|Nói quan tâm đến|I am interested in history.|Tôi quan tâm đến nghệ thuật.=I am interested in art.|Tôi quan tâm đến máy tính.=I am interested in computers.
…makes me…|Nói điều gì khiến mình cảm thấy|Music makes me happy.|Trời mưa làm tôi buồn ngủ.=Rain makes me sleepy.|Bộ phim này làm tôi cười.=This film makes me laugh.
Nói về âm nhạc|a friend who loves music|I am making a playlist. What music do you like?
Nói về đồ ăn|a host family member who will cook for the learner|I am cooking tonight. What do you like to eat?
Nói về phim ảnh|a colleague who watches a film every night|I need a new film to watch. What do you like?
Tìm sở thích chung|a person the learner has just met at a club|So, what do you do for fun?
Chọn khóa học|a school adviser. The learner is choosing a short course|We have many courses. What are you interested in?
# Gọi điện và nhắn tin
Can I speak to…?|Xin gặp ai|Can I speak to Mary?|Cho tôi gặp quản lý được không?=Can I speak to the manager?|Cho tôi gặp anh trai bạn được không?=Can I speak to your brother?
I am calling about…|Nói lý do gọi|I am calling about the flat.|Tôi gọi về công việc đó.=I am calling about the job.|Tôi gọi về đơn hàng của tôi.=I am calling about my order.
Can you tell…that…?|Nhờ nhắn lại|Can you tell him that I called?|Bạn nhắn cô ấy là tôi sẽ đến muộn nhé?=Can you tell her that I will be late?|Bạn nhắn anh ấy là cuộc họp lúc ba giờ nhé?=Can you tell him that the meeting is at three?
Sorry, can you repeat…?|Nhờ nhắc lại|Sorry, can you repeat that?|Xin lỗi, bạn nhắc lại số được không?=Sorry, can you repeat the number?|Xin lỗi, bạn nhắc lại địa chỉ được không?=Sorry, can you repeat the address?
I will call back…|Nói sẽ gọi lại|I will call back later.|Tôi sẽ gọi lại sau bữa trưa.=I will call back after lunch.|Tôi sẽ gọi lại ngày mai.=I will call back tomorrow.
Gọi đến văn phòng|a secretary. The learner wants to speak to the boss|Good morning, Green Company. How can I help?
Hỏi thuê nhà|a landlord on the phone. The learner saw an advert for a flat|Hello? Who is this, please?
Hỏi về đơn hàng|a customer service worker. The learner's order has not arrived|Thank you for calling. What is the problem?
Gọi cho bạn, mẹ bạn nghe máy|the mother of the learner's friend. The friend is not at home|Hello! Anna is not here right now.
Đặt lịch cắt tóc|a hairdresser on the phone. The learner wants a haircut|Hello, Bella Hair. How can I help you?
# Nói về nơi ở
There is…next to…|Nói vị trí|There is a park next to my house.|Có một tiệm bánh cạnh ngân hàng.=There is a bakery next to the bank.|Có một cái bàn cạnh giường.=There is a table next to the bed.
It has…|Nói nhà có gì|It has two bedrooms.|Nó có một khu vườn nhỏ.=It has a small garden.|Nó có cửa sổ lớn.=It has big windows.
I live near…|Nói ở gần đâu|I live near a river.|Tôi sống gần trường học.=I live near a school.|Tôi sống gần bến xe buýt.=I live near a bus stop.
The best thing about…is…|Nói điểm hay nhất|The best thing about my flat is the view.|Điều tuyệt nhất ở thị trấn tôi là đồ ăn.=The best thing about my town is the food.|Điều tuyệt nhất ở phòng tôi là ánh sáng.=The best thing about my room is the light.
There are not many…|Nói không có nhiều|There are not many trees here.|Không có nhiều cửa hàng ở đây.=There are not many shops here.|Không có nhiều xe hơi trên phố tôi.=There are not many cars on my street.
Giới thiệu nhà mình|a friend visiting the learner's home for the first time|Wow, so this is your home! Show me around.
Kể về quê|a foreign colleague who knows nothing about the learner's town|Where do you live? I want to know more!
Cho thuê phòng|a person who wants to rent a room in the learner's flat|Hi, I saw your advert. Can you describe the room?
Khu phố của bạn|a person who may move to the learner's area|I may move here. What is it like?
Ngôi nhà mơ ước|a friend dreaming about houses with the learner|If you could have any house, what would it be like?
# Khi không hiểu
What does…mean?|Hỏi nghĩa|What does this sign mean?|Từ này nghĩa là gì?=What does this word mean?|Đèn đỏ này nghĩa là gì?=What does this red light mean?
How do you say…in English?|Hỏi cách nói|How do you say this in English?|Từ này nói tiếng Anh thế nào?=How do you say this word in English?|Tên món này nói tiếng Anh thế nào?=How do you say this dish in English?
Can you spell…?|Nhờ đánh vần|Can you spell your name?|Bạn đánh vần tên đường được không?=Can you spell the street name?|Bạn đánh vần từ đó được không?=Can you spell that word?
Do you mean…?|Kiểm tra lại ý|Do you mean this Friday?|Ý bạn là tòa nhà màu trắng à?=Do you mean the white building?|Ý bạn là ngày mai à?=Do you mean tomorrow?
I understand…, but…|Nói phần hiểu, phần chưa|I understand the question, but I do not know the answer.|Tôi hiểu ý chính nhưng không hiểu từ này.=I understand the main idea, but I do not understand this word.|Tôi hiểu bạn nhưng bạn nói nhanh quá.=I understand you, but you speak too fast.
Trong lớp học|a teacher explaining a new topic a little too fast|Today we will talk about recycling. Any questions?
Hướng dẫn ở chỗ làm|a colleague explaining a new task with some difficult words|You need to submit the form before the deadline, okay?
Biển báo lạ|a guard at a museum. The learner does not understand a sign|Excuse me, please read the sign.
Điền tờ khai|an officer helping people with forms at a public office|Please fill in this form. Do you need any help?
Nói chuyện với người nói nhanh|a friendly person who uses informal words|Hey, wanna grab a bite after class?`};
