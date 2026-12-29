/* Bộ chấm chạy ngay trong trình duyệt, không gọi Claude.
   Lớp 1: luật riêng cho lỗi người Việt hay mắc (RULES, PHRASES, tenses).
   Lớp 2: Harper, bộ kiểm tra ngữ pháp mã nguồn mở (Apache-2.0), tải một lần khi cần.
   Điểm và CEFR tính từ số đo của bài: mật độ lỗi, từ vựng, cấu trúc, từ nối, độ dài câu.
   Thêm luật: thêm một dòng vào PHRASES (cụm cố định) hoặc RULES (cần tính toán), rồi thử với câu đúng để tránh báo nhầm. */
window.CHAM=(()=>{
/* ---------- chia động từ ---------- */
const IRR='go went gone,have had had,do did done,see saw seen,eat ate eaten,write wrote written,take took taken,come came come,make made made,get got got,give gave given,know knew known,think thought thought,buy bought bought,bring brought brought,teach taught taught,catch caught caught,find found found,tell told told,say said said,meet met met,leave left left,feel felt felt,keep kept kept,sleep slept slept,spend spent spent,send sent sent,build built built,lose lost lost,win won won,sit sat sat,stand stood stood,understand understood understood,run ran run,begin began begun,drink drank drunk,sing sang sung,swim swam swum,speak spoke spoken,break broke broken,choose chose chosen,drive drove driven,ride rode ridden,forget forgot forgotten,fall fell fallen,fly flew flown,grow grew grown,wear wore worn,pay paid paid,sell sold sold,hear heard heard,hold held held,become became become,show showed shown,wake woke woken,steal stole stolen,draw drew drawn,throw threw thrown,lead led led,mean meant meant,learn learned learned,read read read,put put put,cut cut cut,let let let,cost cost cost,hit hit hit,set set set,hurt hurt hurt,quit quit quit'.split(',').map(x=>x.split(' '));
const REG='like want need work live study play talk walk watch help ask call start finish visit travel stay move open close cook clean wash enjoy love hate hope plan decide try use change learn listen look wait arrive return receive answer explain discuss join agree believe remember stop shop rain happen improve prepare practise practice invite order check share save worry seem appear follow allow avoid suggest recommend create develop reduce increase provide support miss smile laugh cry marry graduate book borrow relax rest celebrate chat complain apologise apologize solve manage attend contact consider prefer care pass end turn'.split(' ');
const DBL=new Set('stop plan shop chat prefer swim run get put cut sit begin win set let hit quit forget travel'.split(' '));
const IR=new Map(IRR.map(x=>[x[0],x]));
const stem=v=>DBL.has(v)?v+v.slice(-1):v;
const past=v=>v==='be'?'was':IR.has(v)?IR.get(v)[1]:/e$/.test(v)?v+'d':/[^aeiou]y$/.test(v)?v.slice(0,-1)+'ied':stem(v)+'ed';
const pp=v=>v==='be'?'been':IR.has(v)?IR.get(v)[2]:past(v);
const ing=v=>v==='be'?'being':/ie$/.test(v)?v.slice(0,-2)+'ying':/[^e]e$/.test(v)?v.slice(0,-1)+'ing':stem(v)+'ing';
const s3=v=>v==='have'?'has':v==='be'?'is':/(s|sh|ch|x|z|o)$/.test(v)?v+'es':/[^aeiou]y$/.test(v)?v.slice(0,-1)+'ies':v+'s';
const BASE=new Set([...IR.keys(),...REG]),FORM=new Map();
for(const v of BASE)for(const[k,f]of[['s',s3(v)],['p',past(v)],['pp',pp(v)],['g',ing(v)]])if(!BASE.has(f)&&!FORM.has(f))FORM.set(f,{v,k});
for(const f of['is','are','am','was','were'])FORM.set(f,{v:'be',k:'s'});
const alt=a=>[...a].sort((x,y)=>y.length-x.length).join('|');
const V=alt(BASE),F=alt(FORM.keys());

/* ---------- danh từ ---------- */
const IRPL={person:'people',child:'children',man:'men',woman:'women',foot:'feet',tooth:'teeth',wife:'wives',life:'lives',knife:'knives'};
const plural=n=>IRPL[n]||(/(s|sh|ch|x)$/.test(n)?n+'es':/[^aeiou]y$/.test(n)?n.slice(0,-1)+'ies':n+'s');
const UNIT='second minute hour day week month year'.split(' ');
const CN=[...UNIT,...'question problem friend student teacher book car house city country person child man woman job company meeting project customer client colleague plan idea reason place restaurant hotel room language lesson word sentence mistake exam test subject class school university hospital shop store street road building tree flower animal dog cat bird phone computer laptop app game film movie song picture photo story letter email message report document file system tool error user example way thing part step skill advantage disadvantage benefit topic opinion country family member brother sister son daughter neighbour dish meal cup bottle bag shirt dress shoe ticket trip tourist worker employee manager leader difference difficulty chance opportunity activity habit hobby kilometre kilometer dollar parent neighbour chair table window door key plant vegetable sport team toy engineer nurse guest passenger visitor partner photo station street island beach mountain market website link device customer product price order bill box card deadline salary interview candidate recipe ingredient appointment goal challenge solution suggestion rule task request'.split(' ')];
const PL=new Map([...new Set(CN)].map(n=>[plural(n),n])),CNA=alt(new Set(CN)),PLA=alt(PL.keys());
const an=w=>/^(uni(?!n|m|d)|use|usu|euro|one$|once$|u[bkrt][aeiou])/i.test(w)?'a ':/^([aeiou]|hour|honest|honour)/i.test(w)?'an ':'a ';
const JOB='student teacher engineer doctor accountant nurse manager developer lawyer driver consultant designer programmer farmer worker singer writer artist journalist businessman businesswoman housewife freelancer tester analyst receptionist waiter waitress cook leader member volunteer tourist'.split(' ').join('|');
const CNT='meeting|problem|question|dream|plan|chance|car|house|dog|cat|friend|job|headache|idea|party|exam|test|brother|sister|boyfriend|girlfriend|fever|toothache|stomachache|interview|appointment|child|son|daughter|baby|computer|laptop|phone|motorbike|bicycle|bike|garden|reason|solution|suggestion|opportunity|family|teacher|boss|book|ticket|room|flat|apartment|trip';
const ADJ='good|big|small|new|nice|great|important|beautiful|long|short|serious|special|bad|difficult|busy|large|old|young|modern|famous|interesting|useful|happy|wonderful|lovely|quiet|kind|clean|popular|simple|strange|terrible|friendly|cheap|comfortable|different';
const CNT2=CNT+'|place|city|country|person|man|woman|film|movie|restaurant|village|way|experience|day|town|hotel|company|story|song|game|system|tool|skill|decision|choice|habit|hobby|language|subject|school|university';
const END="(?=\\s*(?:[.,!?;:\\n]|$|\\b(?:and|at|in|on|for|who|which|that|with|but|because|from|now|when|so|to|about|near|this|next|last|tomorrow|yesterday|today)\\b))";
const NUM='two|three|four|five|six|seven|eight|nine|ten|eleven|twelve|many|several|few|both|these|those|a lot of|lots of|[2-9]|[1-9]\\d{1,3}';
const POSS='my|his|her|our|their|your',KIN='mother|father|mom|mum|dad|brother|sister|son|daughter|wife|husband|friend|boss|teacher|manager|colleague|girlfriend|boyfriend|grandmother|grandfather|uncle|aunt|cousin|neighbour|parents|friends';
const AUX="do|does|did|don't|doesn't|didn't|can|could|will|would|should|must|may|might|to|let|lets|make|makes|made|help|helps|helped|see|saw|hear|heard|watch|watched|have|has|had|not";
const DUR='\\d+|a few|few|several|many|two|three|four|five|six|seven|eight|nine|ten|a|one';
const S='(?<=^|[.!?\\n]\\s*)';

/* ---------- cụm cố định: [sai (regex), đúng, loại, vì sao] ---------- */
const G='Giới từ',W='Cách dùng từ',D='Dạng từ',L='Từ nối',C='Cấu trúc',AG_='Hòa hợp chủ ngữ và động từ',NP_='Số ít, số nhiều';
const PHRASES=[
["(?<!\\blet)(?:\\b|(?='))(am|is|are|was|were|'m|'re|'s) (not )?agree\\b",m=>/^wa|^we/.test(m[1])?(m[2]?'did not agree':'agreed'):m[2]?(/is|'s/.test(m[1])?'does not agree':'do not agree'):(/is|'s/.test(m[1])?'agrees':'agree'),C,'"Agree" là động từ thường, không đi với "be".'],
["\\bdiscuss(es|ed|ing)? about\\b",'discuss$1',G,'"Discuss" đi thẳng với tân ngữ, không cần "about".'],
["\\bmention(s|ed)? about\\b",'mention$1',G,'"Mention" đi thẳng với tân ngữ, không cần "about".'],
["\\b(marry|married|marries) with\\b",m=>m[1]==='married'?'married to':m[1],G,'Dùng "marry someone" hoặc "be married to someone".'],
["\\bcontact(s|ed)? (?:with|to) (me|him|her|us|them|you)\\b",'contact$1 $2',G,'"Contact" (động từ) đi thẳng với người.'],
["\\bemphasi[sz]e(s|d)? on\\b",'emphasise$1',G,'"Emphasise" không cần "on".'],
["\\bdepend(s|ed)? (?:of|in|to|from)\\b",'depend$1 on',G,'"Depend" luôn đi với "on".'],
["\\blisten(s|ed|ing)? (?=(?:music|radio|songs?|podcasts?|the|him|her|me|them|my|your)\\b)",'listen$1 to ',G,'"Listen" cần "to" trước tân ngữ.'],
["\\bwait(s|ed|ing)? (?=(?:me|him|her|us|them|you|my|the (?:bus|train|result|results))\\b)",'wait$1 for ',G,'"Wait" cần "for" trước tân ngữ.'],
["\\barriv(e|es|ed|ing) to\\b",'arriv$1 at',G,'Dùng "arrive at" (địa điểm nhỏ) hoặc "arrive in" (thành phố, nước), không dùng "to".'],
["\\b(go|goes|went|going|come|comes|came|coming|get|got|return|returned) to home\\b",'$1 home',G,'"Home" ở đây là trạng từ nên không cần "to".'],
["\\b(go|goes|went|going) to (shopping|swimming|camping|fishing|hiking|sightseeing|running|jogging)\\b",'$1 $2',C,'Dùng "go + V-ing" cho các hoạt động, không có "to".'],
["\\bgood in (?=(?:english|math|maths|science|cooking|singing|playing|speaking|sports?|languages?)\\b)",'good at ',G,'Giỏi việc gì: "good at".'],
["\\binterested (?:on|about|at|with)\\b",'interested in',G,'"Interested" đi với "in".'],
["\\b(am|is|are|was|were|'m|'re|feel|felt|get|got|become|became) ((?:very |really |so |quite )?)interesting in\\b",'$1 $2interested in',D,'Người cảm thấy quan tâm dùng "interested in"; "interesting" tả vật gây hứng thú.'],
["\\b(I am|I'm|I was|I feel|I felt|we are|we were) ((?:very |really |so |quite |too )?)(boring|exciting|tiring|confusing|disappointing|surprising|relaxing|worrying|frightening|embarrassing|annoying|exhausting)\\b(?! (?:the|my|him|her|them|you))",m=>m[1]+' '+(m[2]||'')+m[3].replace(/ing$/,'ed'),D,'Tả cảm xúc của người dùng đuôi -ed; đuôi -ing tả vật gây ra cảm xúc.'],
["\\bdespite of\\b",'despite',L,'"Despite" đi thẳng với danh từ; chỉ "in spite of" mới có "of".'],
["\\bin spite (?!of\\b)",'in spite of ',L,'Cụm đúng là "in spite of".'],
["\\b(?<!the )same (?:with|like)\\b",'the same as',L,'Cụm đúng là "the same as".'],["\\bthe same with\\b",'the same as',L,'Cụm đúng là "the same as".'],
["\\bdifferent with\\b",'different from',G,'Dùng "different from".'],
["\\b(?:in|by) (?:the )?other hand\\b",'on the other hand',L,'Cụm đúng là "on the other hand".'],
["\\baccording to me\\b",'in my opinion',L,'"According to" dùng cho nguồn khác. Ý kiến của mình: "in my opinion".'],
["\\bin my opinion, ?I (?:think|believe) (?:that )?",'in my opinion, ',W,'"In my opinion" và "I think" trùng nghĩa, chỉ dùng một.'],
["\\bnow a days?\\b|\\bnowaday\\b",'nowadays',W,'Viết liền: "nowadays".'],
["\\b(?:in|at) (?=(?:monday|tuesday|wednesday|thursday|friday|saturday|sunday)\\b)",'on ',G,'Trước thứ trong tuần dùng "on".'],
["\\b(?:on|at) (?=(?:january|february|march|april|june|july|august|september|october|november|december)\\b(?! \\d{1,2}\\b))",'in ',G,'Trước tháng dùng "in".'],
["\\b(?:on|at) (?=(?:19|20)\\d\\d\\b(?! [a-z]+s\\b))",'in ',G,'Trước năm dùng "in".'],
["\\b(?:at|on) the (?=(?:morning|afternoon|evening)\\b(?! (?:of|session|shift|flight|train|meeting|class)))",'in the ',G,'Dùng "in the morning / afternoon / evening".'],
["\\bin (?:the )?weekends?\\b",'at the weekend',G,'Dùng "at the weekend" (Anh) hoặc "on the weekend" (Mỹ).'],
["\\b(?:in|at|on) (?=(?:last|next) (?:night|week|month|year|summer|winter|weekend|monday|tuesday|wednesday|thursday|friday|saturday|sunday)\\b)",'',G,'Trước "last" và "next" chỉ thời gian không dùng giới từ.'],
["(?<!\\b(?:mov|com|came|come|pop|dropp?|carry|carri|go|went|log|check|stay|call|bring|brought|turn|mov|hand|sign|work)(?:e|ed|es|ing|ped|ping)? )\\b(?:in|at|on) (?=(?:yesterday|tomorrow)\\b)",'',G,'Trước "yesterday", "tomorrow" không dùng giới từ.'],
["\\bevery days\\b",'every day','Số ít, số nhiều','Sau "every" là danh từ số ít.'],
["\\ba lots of\\b",'a lot of',W,'Dùng "a lot of" hoặc "lots of".'],["(?<!\\b(?:a|whole|the|this|that|awful) )\\blot of\\b",'a lot of',W,'Dùng "a lot of" hoặc "lots of".'],
["\\banother (?="+"(?:"+PLA+")\\b)",'other ','Số ít, số nhiều','"Another" đi với số ít, "other" đi với số nhiều.'],
["\\bothers (?=(?:people|"+PLA+")\\b)",'other ','Số ít, số nhiều','Trước danh từ dùng "other", không thêm "s".'],
["\\bmore (better|worse|easier|cheaper|bigger|smaller|faster|taller|higher|older|younger|longer|shorter|stronger|happier|nicer|lower|hotter|colder|safer|healthier|busier|larger|quicker|richer|later|closer)\\b",'$1','So sánh','Tính từ đã có đuôi "-er" thì không thêm "more".'],
["\\bmost (best|worst|easiest|cheapest|biggest|smallest|fastest|tallest|highest|oldest|youngest|longest|shortest|strongest|happiest|nicest|largest)\\b",'$1','So sánh','Tính từ đã có đuôi "-est" thì không thêm "most".'],
["\\bas same as\\b",'the same as','So sánh','Cụm đúng là "the same as".'],
["\\b(better|worse|bigger|smaller|cheaper|faster|taller|higher|older|younger|easier|longer|shorter|stronger|larger) (?:then|that) (?=(?:me|him|her|us|them|you|my|the|before|last|other)\\b)",'$1 than ','So sánh','So sánh hơn dùng "than".'],
["\\bchilds\\b|\\bchildrens\\b(?!')",'children','Số ít, số nhiều','Số nhiều của "child" là "children".'],["\\bpeoples\\b",'people','Số ít, số nhiều','"People" đã là số nhiều.'],["\\b(?<!')mans\\b",'men','Số ít, số nhiều','Số nhiều của "man" là "men".'],["\\bwomans\\b",'women','Số ít, số nhiều','Số nhiều của "woman" là "women".'],
["\\b(information|equipment|homework|furniture|luggage|knowledge|traffic|feedback|software|housework)s\\b",'$1','Số ít, số nhiều','Danh từ này không đếm được nên không thêm "s".'],["\\bmany (advice|information|equipment|homework|knowledge)s\\b",'a lot of $1','Số ít, số nhiều','Danh từ này không đếm được: không thêm "s", và đi với "much" hoặc "a lot of".'],["\\badvices\\b",'advice','Số ít, số nhiều','"Advice" không đếm được nên không thêm "s".'],
["\\bmany (?=(?:information|advice|equipment|homework|money|time|furniture|knowledge|traffic|food|water|work|luggage|feedback|experience)\\b(?! \\w+s\\b))",'much ','Số ít, số nhiều','Danh từ không đếm được đi với "much" hoặc "a lot of".'],
["\\bmuch (?=(?:people|"+PLA+")\\b)",'many ','Số ít, số nhiều','Danh từ đếm được số nhiều đi với "many".'],
["\\ban? (?=(?:advice|information|equipment|homework|furniture|luggage|money)\\b(?! (?:"+CNA+"|desk|centre|center|technology|security|transfer|page|column|columnist|sheet)\\b))",'some ','Mạo từ','Danh từ không đếm được không đi với "a/an".'],
["\\b(will|would|can|could|might|may) (?=(?:better|worse|easier|harder|happy|happier|difficult|good|bad|late|busy|sad|angry|useful|helpful|important)\\s*(?:[.,!?]|$|\\b(?:if|when|for|than|because|and|but)\\b))",'$1 be ',C,'Trước tính từ cần động từ "be".'],
["\\b(he|she|it) dont\\b","$1 doesn't",AG_,'Với he, she, it dùng "doesn\'t".'],
["\\bwill can\\b",'will be able to',C,'Không dùng hai động từ khuyết thiếu liền nhau.'],["\\bto can\\b",'to be able to',C,'Sau "to" dùng "be able to", không dùng "can".'],
["(?<!\\b(?:everything|all|anything|whatever|best|much|hard) (?:that )?(?:I|you|we|they|he|she|it) )\\b(must|can|should|could|might) to (?=[a-z]+\\b)",'$1 ',C,'Sau động từ khuyết thiếu là động từ nguyên mẫu không "to".'],
["\\b(I|you|we|they) doesn't\\b",'$1 don\'t','Hòa hợp chủ ngữ và động từ','"Doesn\'t" chỉ dùng với he, she, it.'],["\\b(he|she|it) don't\\b",'$1 doesn\'t','Hòa hợp chủ ngữ và động từ','Với he, she, it dùng "doesn\'t".'],
["\\b(I|he|she|we|they|you) born\\b",m=>m[1]+(/^(I|he|she)$/i.test(m[1])?' was':' were')+' born',C,'Sinh ra: "was / were born".'],
["\\b(say|says|said) (me|him|her|us|them)\\b(?! (?:to|that is))",m=>({say:'tell',says:'tells',said:'told'})[m[1].toLowerCase()]+' '+m[2],W,'"Say" không đi thẳng với người; dùng "tell someone".'],
["\\b(tell|tells|told) to (me|him|her|us|them)\\b",'$1 $2',G,'"Tell" đi thẳng với người, không cần "to".'],
["\\bexplain(s|ed)? (me|him|her|us|them)\\b",'explain$1 to $2',G,'Dùng "explain something to someone".'],
["\\bthank for\\b",'thanks for',W,'Dùng "thanks for" hoặc "thank you for".'],
["\\bbecause of (?=(?:I|he|she|we|they|it is|it was|there)\\b)",'because ',L,'"Because of" đi với danh từ; trước một mệnh đề dùng "because".'],
["\\b(open|opened|opens) the (light|lights|TV|television|fan|air conditioner|computer|radio)\\b",m=>({open:'turn',opened:'turned',opens:'turns'})[m[1].toLowerCase()]+' on the '+m[2],W,'Bật thiết bị điện: "turn on".'],
["\\b(close|closed|closes) the (light|lights|TV|television|fan|air conditioner|radio)\\b",m=>({close:'turn',closed:'turned',closes:'turns'})[m[1].toLowerCase()]+' off the '+m[2],W,'Tắt thiết bị điện: "turn off".'],
["\\b(have|has|had) (\\d+|twenty|thirty) years old\\b",m=>({have:'am',has:'is',had:'was'})[m[1].toLowerCase()]+' '+m[2]+' years old',C,'Nói tuổi dùng "be", không dùng "have".'],
["\\bvery much (interesting|good|beautiful|important|nice)\\b",'very $1',W,'Trước tính từ chỉ dùng "very".'],
["\\bvery (like|love|want|enjoy|hate|miss|need|appreciate|hope)(s|d)?\\b",'really $1$2',W,'"Very" không bổ nghĩa cho động từ; dùng "really".'],
["\\bso that is why\\b",'that is why',L,'"So" và "that is why" trùng nghĩa.'],
["\\bthe reason (is )?because\\b",m=>'the reason is that',L,'Dùng "the reason is that…" hoặc chỉ dùng "because".'],
["\\b(two|three|four|five|six|many|several|a few) time\\b(?! (?:zone|slot|limit|frame))",'$1 times','Số ít, số nhiều','Nói số lần: "two times", "many times".'],
["\\bby (my|his|her|our|their) (motorbike|bike|bicycle|motorcycle)\\b",'on $1 $2',G,'Dùng "by motorbike" hoặc "on my motorbike".'],["\\bby (my|his|her|our|their) (car|taxi)\\b",'in $1 $2',G,'Dùng "by car" hoặc "in my car".'],
["\\b(a lot of|much|many|more|some|no|years of) experiences in\\b",m=>(m[1].toLowerCase()==='many'?'a lot of':m[1])+' experience in',NP_,'"Experience" nghĩa kinh nghiệm thì không đếm được.'],
["\\bborrow (me|him|her|us|them)\\b",'lend $1',W,'Cho ai mượn: "lend". "Borrow" là đi mượn.'],
["\\balmost (?=(?:people|students|children|companies|users|customers)\\b)",'most ',W,'Hầu hết (danh từ): "most". "Almost" nghĩa là gần như.'],["\\balmost of\\b",'most of',W,'Hầu hết trong số: "most of".'],
["\\b(work|works|worked|working|study|studies|studied|try|tried) hardly\\b",'$1 hard',D,'Chăm chỉ: "work hard". "Hardly" nghĩa là hầu như không.'],
["\\bfamous (?:with|by)\\b",'famous for',G,'Nổi tiếng về điều gì: "famous for".'],["\\bat late\\b(?! \\w+ing)",'late',G,'"Late" là trạng từ nên không cần "at".'],
["\\b(be|being|am|is|are|was|were) (carefully|quietly|politely|happily|angrily|patiently)\\b(?=\\s*(?:[.,!?]|$|\\b(?:and|when|with|to|because)\\b))",m=>m[1]+' '+({happily:'happy',angrily:'angry'}[m[2].toLowerCase()]||m[2].replace(/ly$/i,'')),D,'Sau "be" dùng tính từ, không dùng trạng từ.'],
["\\binterested to (learn|study|work|travel|join|play|read|do)\\b",m=>'interested in '+ing(m[1].toLowerCase()),C,'"Interested" đi với "in + V-ing".'],
["\\bdo (he|she)\\b",'does $1',AG_,'Với he, she dùng "does".'],["\\bdo (you|we|they|I) can\\b",'can $1',C,'"Can" tự đảo lên trước chủ ngữ, không cần "do".'],
["\\b((?:the \\w+ )yesterday) (is|are)\\b",m=>m[1]+(m[2]==='is'?' was':' were'),'Thì của động từ','"Yesterday" đi với quá khứ đơn.'],
["\\bnear (?:from|with)\\b",'near',G,'"Near" đi thẳng với danh từ.'],
["\\b(film|movie|book|lesson|class|story|match|game|party|job|trip|work|meeting) ((?:is|was) (?:very |so |really |too |quite )?)(bored|interested|excited|tired|confused|disappointed|relaxed)\\b",m=>m[1]+' '+m[2]+m[3].replace(/ed$/,'ing'),D,'Tả vật gây ra cảm xúc dùng đuôi -ing.'],
["\\b(I|we|they|people|children) like (eat|go|play|read|watch|drink|cook|swim|listen|travel|study|learn|sing|buy|make|do)\\b(?= )",m=>m[1]+' like '+ing(m[2].toLowerCase()),'Dạng của động từ','Sau "like" dùng V-ing hoặc "to + động từ".'],
["\\black of (?=(?:money|time|water|sleep|experience)\\b)(?<=\\b(?:I|we|they|you) lack of )",'lack ',G,'Khi "lack" là động từ thì không có "of".']];

/* ---------- luật cần tính toán: re, g = nhóm được sửa (mặc định cả cụm), to trả về null nghĩa là bỏ qua ---------- */
const AG='Hòa hợp chủ ngữ và động từ',NP='Số ít, số nhiều',VF='Dạng của động từ',MT='Mạo từ';
const RULES=[
{re:"\\b(?:although|though|even though)\\b[^.!?;\\n]{3,120}?(,? but) ",g:1,to:()=>',',t:L,h:'Tiếng Anh chỉ dùng một trong hai từ nối này.',w:'Đã có "although" thì không dùng "but" trong cùng câu.'},
{re:S+"because\\b[^.!?;\\n]{3,120}?(,? so) (?=(?:I|you|we|they|he|she|it|my|the|this|there)\\b)",g:1,to:()=>',',t:L,h:'Tiếng Anh chỉ dùng một trong hai từ nối này.',w:'Đã có "because" thì không dùng "so" trong cùng câu.'},
{re:S+`((?:${POSS}) (?:${KIN}))(,? (?:he|she|they)) (?=(?:is|are|was|were|has|have|${F}|${V})\\b)`,g:2,to:()=>'',t:C,h:'Câu này có hai chủ ngữ.',w:'Chủ ngữ đã có rồi, không lặp lại bằng he, she, they.'},
{re:`\\b(look(?:s|ed|ing)? forward to|(?:am|is|are|'m|get|got) used to|object to) (${V})\\b(?! (?:with|of)\\b(?<=work of))`,g:2,to:m=>ing(m[2].toLowerCase()),t:VF,h:'"To" ở đây là giới từ. Sau nó động từ có dạng nào?',w:'"To" trong cụm này là giới từ nên theo sau là V-ing.'},
{re:`\\b(?:enjoy(?:s|ed)?|avoid(?:s|ed)?|finish(?:es|ed)?|mind|consider(?:s|ed)?|practi[sc]e[sd]?|keep|keeps|kept|suggest(?:s|ed)?|give up|gave up|can't stand|can't help) (to (${V}))\\b`,g:1,to:m=>ing(m[2].toLowerCase()),t:VF,h:'Động từ đứng trước cần V-ing hay "to + động từ"?',w:'Sau động từ này dùng V-ing.'},
{re:`\\bsuggest(s|ed)? (me|him|her|us|them|you) to (${V}|be)\\b`,to:m=>`suggest${m[1]||''} that ${({me:'I',him:'he',her:'she',us:'we',them:'they',you:'you'})[m[2].toLowerCase()]} ${m[3]}`,t:C,h:'"Suggest" không đi với "someone to do".',w:'Dùng "suggest that someone do something".'},
{re:`(?<!\\b(?:ask|asked|know|wonder|wondering|wondered|sure|see|doubt|question) )\\bif (I|you|we|they|he|she|it) will (?!be able)(${V}|be)\\b`,to:m=>{const x=/^(he|she|it)$/i.test(m[1]),i=/^I$/i.test(m[1]);return`if ${m[1]} ${m[2]==='be'?(x?'is':i?'am':'are'):x?s3(m[2]):m[2]}`},t:'Câu điều kiện',h:'Trong mệnh đề "if" nói về tương lai, động từ ở thì nào?',w:'Sau "if" nói về tương lai dùng thì hiện tại đơn, không dùng "will".'},
{re:`\\b(?:can|could|will|would|should|must|may|might|cannot|can't|won't|couldn't|shouldn't|wouldn't) (?:(?:not|also|always|never|really|even|just|still|only) )?(${F})\\b`,g:1,to:m=>{const f=FORM.get(m[1].toLowerCase());return f.k==='g'&&!/\b(I|you|he|she|it|we|they) $/i.test(m.input.slice(0,m.index))?null:f.v},t:VF,h:'Động từ sau "can, will, should…" ở dạng nào?',w:'Sau động từ khuyết thiếu là động từ nguyên mẫu.'},
{re:`\\b(?:didn't|did not|doesn't|does not|don't|do not) (?:(?:really|always|usually|even|often|just) )?(${F})\\b`,g:1,to:m=>FORM.get(m[1].toLowerCase()).v,t:VF,h:'Trợ động từ đã mang thì rồi. Động từ chính ở dạng nào?',w:'Sau "do / does / did not" là động từ nguyên mẫu.'},
{re:`\\b(?:did|does|do) (?:I|you|he|she|it|we|they) (?:(?:really|always|usually|often|ever) )?(${F})\\b`,g:1,to:m=>FORM.get(m[1].toLowerCase()).k==='g'?null:FORM.get(m[1].toLowerCase()).v,t:VF,h:'Trợ động từ đã mang thì rồi. Động từ chính ở dạng nào?',w:'Trong câu hỏi có "do / does / did", động từ chính ở nguyên mẫu.'},
{re:`\\b(want|wants|wanted|need|needs|needed|have|has|had|going|decided|hope|hopes|tried|try|plan|planned|used|able|agreed|forgot|refused|learn|started|began) to (${F})\\b`,g:2,to:m=>{const f=FORM.get(m[2].toLowerCase());return f.k==='g'&&!/^(want|need|decided|hope|going|able|plan|planned|agreed)/i.test(m[1])?null:f.v},t:VF,h:'Sau "to" ở đây động từ có dạng nào?',w:'Sau "to" ở cụm này là động từ nguyên mẫu.'},
{re:"(?<!\\b(?:my|his|her|our|their|your|the|if|this|a) )\\b(want|wants|wanted|need|needed|hope|hoped|decide|decided|plan|planned|would like|'d like) (buy|go|be|become|have|get|make|take|learn|find|see|do|eat|know|meet|say|tell|improve|speak|write|read|send|give|bring|build|visit|study|live|work|travel)\\b(?= )",to:m=>m[1]+' to '+m[2],t:C,h:'Giữa hai động từ này còn thiếu một từ.',w:'Hai động từ này nối với nhau bằng "to".'},
{re:`\\b(?:make|makes|made|let|lets) (?:me|you|him|her|us|them|people) (to (${V}|be))\\b`,g:1,to:m=>m[2],t:C,h:'Sau "make / let + người" có cần "to" không?',w:'"Make" và "let" đi với "người + động từ nguyên mẫu không to".'},
{re:`\\b(?:have|has|had|haven't|hasn't|'ve) (?:(?:never|ever|just|already|also|not|always) )?(${F})\\b`,g:1,to:m=>{const f=FORM.get(m[1].toLowerCase());return f.v!=='be'&&f.k==='p'&&past(f.v)!==pp(f.v)?pp(f.v):null},t:VF,h:'Sau "have / has / had" cần quá khứ phân từ (cột 3).',w:'Thì hoàn thành dùng quá khứ phân từ (V3).'},
{re:`(?<!\\b(?:am|is|are|was|were|be|make|makes|made|as|than|not) )\\b(I|we|they|he|she) (?:(very|so|really|too|quite) )?(happy|tired|sad|busy|hungry|thirsty|sick|ill|late|sorry|ready|afraid|angry|bored|excited|nervous|worried|proud|lucky|interested|good|bad|beautiful|kind|friendly|tall|young|old|married|single|sure)\\b`,to:m=>`${m[1]} ${({i:'am',we:'are',they:'are'})[m[1].toLowerCase()]||'is'} ${m[2]?m[2]+' ':''}${m[3]}`,t:C,h:'Câu này còn thiếu một động từ.',w:'Trước tính từ cần động từ "be": am, is, are (hoặc was, were).'},
{re:`(?<!\\b(?:${AUX}|than|like|and|with|for) )\\b(?:${POSS}) (?:mother|father|mom|mum|dad|brother|sister|son|daughter|wife|husband|friend|boss|teacher|manager|uncle|aunt|cousin) (work|love|need|help|start|play|cook|travel|walk|drive|visit|use)\\b`,g:1,to:m=>s3(m[1].toLowerCase()),t:AG,h:'Chủ ngữ số ít. Động từ cần dạng nào?',w:'Chủ ngữ số ít ở hiện tại đơn: động từ thêm "s / es".'},
{re:`\\b(?:I|we|they|you|he|she) (?:have|has|haven't|hasn't) (?:(?:never|ever|just|already|also|not) )?(see|go|do|eat|take|write|give|know|speak|buy|meet|forget|make|finish|visit|learn|live|work|study|choose|find|lose)\\b`,g:1,to:m=>pp(m[1].toLowerCase()),t:VF,h:'Sau "have / has" cần quá khứ phân từ (cột 3).',w:'Thì hoàn thành dùng quá khứ phân từ (V3).'},
{re:`(?<!\\b(?:of|from|in|with|for|by|to|on|at) )\\b(?:the|my|our|his|her|their|these|those) (?:${PLA}) (?:in|at|on|from) (?:the|my|our|his|her|their|this|that) \\w+ (is|was|has)\\b`,g:1,to:m=>({is:'are',was:'were',has:'have'})[m[1].toLowerCase()],t:AG,h:'Chủ ngữ chính của câu là số ít hay số nhiều?',w:'Chủ ngữ chính là danh từ số nhiều nên động từ ở số nhiều.'},
{re:`\\b(am|is|are) (${[...FORM].filter(x=>x[1].k==='g').map(x=>x[0]).join('|')})\\b(?=[^.!?;\\n]{0,40} since (?:(?:19|20)\\d\\d|last|I|we|he|she|they|january|monday)\\b)`,to:m=>(m[1].toLowerCase()==='is'?'has':'have')+' been '+m[2],t:'Thì của động từ',h:'Việc bắt đầu trong quá khứ và còn tiếp tục. Dùng thì nào?',w:'Có "since" thì dùng hiện tại hoàn thành (tiếp diễn).'},
{re:`\\b(?:this is|it is|it's) the (?:first|second|third) time (?:that )?(I|we|they|you|he|she) (${V})s?\\b`,g:2,to:m=>(/^(he|she)$/i.test(m[1])?'has ':'have ')+pp(m[2].toLowerCase()),t:'Thì của động từ',h:'Sau "This is the first time" dùng thì nào?',w:'Sau "This is the first time" dùng hiện tại hoàn thành.'},
{re:"\\b(?:speak|sing|play|cook|swim|drive|write|dance|work|draw|run|do)(?:s|es)? (?:english |it |football |the piano |the guitar )?(?:very |so |really |quite )?(good)(?=\\s*(?:[.,!?]|$|\\b(?:and|but|because)\\b))",g:1,to:()=>'well',t:D,h:'Từ này bổ nghĩa cho động từ. Dùng tính từ hay trạng từ?',w:'Bổ nghĩa cho động từ dùng trạng từ "well".'},
{re:`(?<!\\b(?:know|knows|knew|ask|asked|sure|wonder|tell|told|say|says|explain|me|him|her|us|them|decide|decided|and|or) )\\b(?:when|after|before|until|as soon as) (I|you|we|they|he|she|it) will (${V}|be)\\b(?![^.!?]*\\?)`,to:m=>{const x=/^(he|she|it)$/i.test(m[1]),i=/^I$/i.test(m[1]);return m[0].split(/ (?=(?:I|you|we|they|he|she|it) will)/i)[0]+' '+m[1]+' '+(m[2]==='be'?(x?'is':i?'am':'are'):x?s3(m[2]):m[2])},t:'Thì của động từ',h:'Sau "when, after, before…" nói về tương lai dùng thì nào?',w:'Mệnh đề thời gian nói về tương lai dùng hiện tại đơn, không dùng "will".'},
{re:`\\b(?:each|every) (${PLA})\\b(?!')`,g:1,to:m=>m[1].toLowerCase()==='people'?'person':PL.get(m[1].toLowerCase()),t:NP,h:'Sau "each / every" danh từ ở số ít hay số nhiều?',w:'Sau "each / every" là danh từ số ít.'},
{re:`\\b(?:ask|asks|asked|know|knows|tell|told|wonder|understand|remember)(?: (?:me|him|her|us|them|you))? (?:where|what|why|when|how|who) ((do|does|did) (I|you|we|they|he|she|it) (${V}))\\b`,g:1,to:m=>m[3]+' '+({do:v=>v,does:s3,did:past})[m[2].toLowerCase()](m[4].toLowerCase()),t:'Trật tự từ',h:'Câu hỏi gián tiếp có đảo trợ động từ không?',w:'Câu hỏi gián tiếp giữ trật tự như câu kể, không dùng "do / does / did".'},
{re:`\\b(I|we|they|he|she) (often|usually|sometimes|never) (${[...FORM].filter(x=>x[1].k==='g').map(x=>x[0]).join('|')})\\b`,g:3,to:m=>{const v=FORM.get(m[3].toLowerCase()).v;return/^(he|she)$/i.test(m[1])?s3(v):v},t:VF,h:'Thói quen dùng thì nào?',w:'Thói quen dùng hiện tại đơn, không dùng V-ing.'},
{re:`(?<!\\b(?:am|is|are|was|were|been|be|than|and|as) )\\b(I|we|they|he|she) (?:(also|just|still|always|now) )?(${[...FORM].filter(x=>x[1].k==='g').map(x=>x[0]).join('|')})\\b`,to:m=>`${m[1]} ${({i:'am',we:'are',they:'are'})[m[1].toLowerCase()]||'is'} ${m[2]?m[2]+' ':''}${m[3]}`,t:VF,h:'V-ing chưa đủ để làm động từ chính của câu.',w:'V-ing cần đi với "be": am, is, are (hoặc was, were).'},
{re:`\\b(?:was|were) (went|had|did|came|saw|ate|bought|got|began|became|wanted|liked|felt|thought|knew)\\b`,to:m=>m[1]==='had'||m[1]==='did'?m[1]:m[1],t:VF,h:'Câu này có hai động từ quá khứ liền nhau.',w:'Quá khứ đơn của động từ thường không cần "was / were".'},
{re:`\\b(I am|I'm|we are|we're|they are|they're|you are|you're) (go|work|learn|study|want|have|think|need|know|eat|buy|come|play)\\b`,to:m=>/^(want|have|think|need|know|live|work|study)$/i.test(m[2])?m[1].split(/[ ']/)[0]+' '+m[2]:m[1]+' '+ing(m[2].toLowerCase()),t:VF,h:'"Be" và động từ thường không đứng cạnh nhau như vậy.',w:'Bỏ "be" (hiện tại đơn), hoặc dùng "be + V-ing" khi việc đang diễn ra.'},
{re:`(?<!\\b(?:for|of|to|with|about|between|from|like) )\\b(I|we|they|you) (?:am|is|has|was)\\b`,to:m=>{const s=m[1],v=m[0].split(' ')[1].toLowerCase(),i=/^I$/i.test(s);if(i&&v!=='is'&&v!=='has')return null;return s+' '+({am:'are',is:i?'am':'are',has:'have',was:'were'})[v]},t:AG,h:'Động từ đã hợp với chủ ngữ chưa?',w:'Chủ ngữ này cần dạng động từ khác.'},
{re:`(?<!\\b(?:${AUX}) )(?<!\\b(?:if|wish|though)\\b[^.!?]{0,30})\\b(he|she|it) (?:are|were)\\b`,to:m=>m[1]+(/were$/i.test(m[0])?' was':' is'),t:AG,h:'Động từ đã hợp với chủ ngữ chưa?',w:'He, she, it đi với "is" hoặc "was".'},
{re:`(?<!\\b(?:${AUX}|suggest|suggested|that|or|than|like|is|was|are|were|for|of) )\\b(?:he|she|it) (?:(?:always|often|usually|also|never|really|sometimes|still|only) )?(${V})\\b`,g:1,to:m=>/^IT/.test(m[0])||['read','put','cut','let','cost','hit','set','hurt','quit','become','come','run','rest','end'].includes(m[1].toLowerCase())&&!/^(come|run|become)$/i.test(m[1])?null:s3(m[1].toLowerCase()),t:AG,h:'Chủ ngữ là he, she, it. Động từ cần thêm gì?',w:'Hiện tại đơn với he, she, it: động từ thêm "s / es".'},
{re:`(?<!\\b(?:${AUX}|than|like|and|with|for|is|was) )\\b(?:${POSS}) (?:mother|father|mom|mum|dad|brother|sister|son|daughter|wife|husband|friend|boss|teacher|manager|colleague|company) (?:(?:always|often|usually|also|never|really|sometimes) )?(go|have|like|want|live|know|think|say|make|get|take|give|eat|buy|teach|speak|study|learn|are)\\b`,g:1,to:m=>m[1].toLowerCase()==='are'?'is':s3(m[1].toLowerCase()),t:AG,h:'Chủ ngữ số ít. Động từ cần dạng nào?',w:'Chủ ngữ số ít ở hiện tại đơn: động từ thêm "s / es".'},
{re:`(?<!\\b(?:of|from|in|with|for|by|to|on|at|about|between|\\w+ing) (?:the |these |those |my |our )?)\\b(?:people|children|they all|(?:${POSS}|the|these|those|many|some|most) (?:${PLA})) (is|was|has|likes|goes|wants|thinks|makes|gets|knows|says|takes|comes|gives|lives|eats|buys|becomes|feels)\\b`,g:1,to:m=>/hours|minutes|days|weeks|months|years|dollars|kilomet/i.test(m[0])?null:({is:'are',was:'were',has:'have'})[m[1].toLowerCase()]||FORM.get(m[1].toLowerCase())?.v||null,t:AG,h:'Chủ ngữ số nhiều. Động từ cần dạng nào?',w:'Chủ ngữ số nhiều đi với động từ không thêm "s".'},
{re:"(?<!\\b(?:do|does|did|can|could|will|would|should|make|makes|made|let|lets|help|helps|for|of|if|suppose|though|wish) )\\b(?:everyone|everybody|someone|somebody|nobody|anyone|no one|every (?:student|person|child|country|company|family|day|student|teacher)) (have|are|were|go|want|need|think|know|love|live|don't)\\b",g:1,to:m=>({have:'has',are:'is',were:'was',"don't":"doesn't"})[m[1].toLowerCase()]||s3(m[1].toLowerCase()),t:AG,h:'"Everyone, someone, every…" là số ít hay số nhiều?',w:'Các từ này đi với động từ số ít.'},
{re:`\\bthere (is|was|'s) (?:many|several|a few|two|three|four|five|six|seven|eight|nine|ten|(?:a lot of|lots of|some) (?:\\w+ )?(?:people|${PLA}|${CNA}))\\b`,g:1,to:m=>m[1].toLowerCase()==='was'?'were':m[1]==="'s"?null:'are',t:AG,h:'Phía sau là số nhiều. Dùng "is" hay "are"?',w:'"There are / were" đi với danh từ số nhiều.'},
{re:"(?<!\\b(?:if|only|though|wish|suppose|unless) )\\bthere (are|were) (?:a|an|one) (?!lot|few|number|couple|variety|range|hundred|thousand|million|great many|dozen|wide|large)",g:1,to:m=>m[1].toLowerCase()==='were'?'was':'is',t:AG,h:'Phía sau là số ít. Dùng "is" hay "are"?',w:'"There is / was" đi với danh từ số ít.'},
{re:`\\bone of (?:the |my |our |his |her |their |these |your )(?:(?:most \\w+|\\w+est|best|worst|main|biggest) )?(${CNA})\\b(?!')`,g:1,to:m=>plural(m[1].toLowerCase()),t:NP,h:'Sau "one of the…" danh từ ở số ít hay số nhiều?',w:'Sau "one of" là danh từ số nhiều.'},
{re:`(?<!\\b(?:a|an|the|this|my|per|every|another|first|last|next|page|room|lesson|unit|number|no|chapter|step|part) )(?<![\\d.,:/-])\\b(?:${NUM}) (?:(?:${ADJ}|other|more) )?(${CNA})\\b(?!['-])(?! (?:old|long|trip|journey|meeting|drive|flight|walk|course|break|contract|project|plan|period|holiday|members?|plans?|owners?|managers?|leaders?|users?)\\b)`,g:1,to:m=>plural(m[1].toLowerCase()),t:NP,h:'Từ đứng trước cho biết có nhiều hơn một.',w:'Sau từ chỉ số lượng nhiều hơn một, danh từ đếm được cần số nhiều.'},
{re:`\\bthis (?=(?:people|${PLA})\\b(?!'))`,to:()=>'these ',t:NP,h:'Danh từ phía sau là số nhiều.',w:'"This" đi với số ít, "these" đi với số nhiều.'},
{re:`\\b(?:am|'m|is|was|be|become|became|as) (${JOB})\\b${END}`,g:1,to:m=>an(m[1])+m[1],t:MT,h:'Danh từ đếm được số ít còn thiếu một từ nhỏ phía trước.',w:'Nói nghề nghiệp, vai trò cần "a / an".'},
{re:`\\b(?:have|has|had|having|buy|bought|want|need|get|got|make|made) ((?:(?:${ADJ}) )?(?:${CNT}))\\b${END}`,g:1,to:m=>an(m[1])+m[1],t:MT,h:'Danh từ đếm được số ít còn thiếu một từ nhỏ phía trước.',w:'Danh từ đếm được số ít cần "a / an" (hoặc "the", "my"…).'},
{re:`\\b(?:is|was) ((?:very |really )?(?:${ADJ}) (?:${CNT2}))\\b${END}`,g:1,to:m=>an(m[1])+m[1],t:MT,h:'Danh từ đếm được số ít còn thiếu một từ nhỏ phía trước.',w:'Danh từ đếm được số ít cần "a / an" (hoặc "the", "my"…).'},
{re:"\\ba (?=([a-z]+))",to:m=>an(m[1])==='an '&&(m[0][0]==='a'||/(^|[.!?\n]\s*)$/.test(m.input.slice(0,m.index)))?'an ':null,t:MT,h:'"A" hay "an"?',w:'Trước âm nguyên âm dùng "an".'},
{re:"\\ban (?=([a-z]+))",to:m=>an(m[1])==='a '?'a ':null,t:MT,h:'"A" hay "an"?',w:'Trước âm phụ âm dùng "a".'},
{re:`\\b(since) (?:${DUR}) (?:minutes?|hours?|days?|weeks?|months?|years?)\\b(?! ago)`,g:1,to:()=>'for',t:G,h:'Phía sau là một khoảng thời gian, không phải mốc thời gian.',w:'"For" đi với khoảng thời gian, "since" đi với mốc thời gian.'},
{re:"\\b(\\w+) \\1\\b",to:m=>/^(that|had|very|really|so|no|bye|ha|do|is|\\d+)$/i.test(m[1])||/^\d+$/.test(m[1])?null:m[1],t:'Lặp từ',h:'Đọc lại, có từ bị viết hai lần.',w:'Từ này bị lặp.'},
{re:"(?<![\\w'])i(?=[\\s',.!?]|$)(?!\\.e)",cs:1,wr:1,to:()=>'I',t:'Viết hoa',h:'Từ chỉ "tôi" viết thế nào?',w:'"I" luôn viết hoa.'},
{re:"(?<=^\\s*|\\n\\s*|(?<!\\b(?:e\\.g|i\\.e|etc|vs|Mr|Mrs|Ms|Dr|[ap]\\.m))[.!?]\\s+)[a-z][\\w']*",cs:1,wr:1,to:m=>m[0][0].toUpperCase()+m[0].slice(1),t:'Viết hoa',h:'Chữ đầu câu viết thế nào?',w:'Chữ đầu câu viết hoa.'},
{re:"\\b(monday|tuesday|wednesday|thursday|friday|saturday|sunday|january|february|april|june|july|august|september|october|november|december|english|vietnamese|vietnam|hanoi|japanese|japan|korean|korea|chinese|china|american|america|london|french|france)\\b",cs:1,wr:1,to:m=>m[1][0].toUpperCase()+m[1].slice(1),t:'Viết hoa',h:'Tên riêng, thứ, tháng, ngôn ngữ viết thế nào?',w:'Tên riêng, thứ, tháng và ngôn ngữ viết hoa.'}];
const HP={'Dạng của động từ':'Động từ ở đây cần dạng nào: nguyên mẫu, V-ing hay cột 3?','Thì của động từ':'Xem lại mốc thời gian. Động từ ở thì nào?',[G]:'Xem lại giới từ ở đây.',[W]:'Cụm này người bản ngữ không dùng như vậy.',[D]:'Xem lại đuôi của từ.',[L]:'Xem lại từ nối.',[C]:'Xem lại cấu trúc của cụm này.','So sánh':'Xem lại dạng so sánh.','Số ít, số nhiều':'Danh từ này là số ít, số nhiều hay không đếm được?','Mạo từ':'Xem lại "a / an".',[AG]:'Động từ đã hợp với chủ ngữ chưa?'};
const COMP=[...PHRASES.map(([re,to,t,w])=>({re,to,t,w,h:HP[t]})),...RULES].map((r,i)=>({...r,id:'r'+i,x:new RegExp(r.re,'gd'+(r.cs?'':'i'))}));

/* ---------- thì quá khứ theo mốc thời gian trong câu ---------- */
const MARK=/\b(yesterday|last (?:night|week|month|year|summer|winter|spring|weekend|monday|tuesday|wednesday|thursday|friday|saturday|sunday)|(?:\d+|a|an|one|two|three|four|five|six|seven|eight|nine|ten|a few|several|many) (?:minutes?|hours?|days?|weeks?|months?|years?) ago|when i was (?:a |at |in |young|small|little|\d)|in ((?:19|20)\d\d))\b/i;
const MIXED=/\b(since|usually|always|every|now|today|nowadays|still|often|these days|if|will|tomorrow|(?:as|than|like|only) yesterday)\b|["“]/i;
const SUBJ=new RegExp(`(?<!\\b(?:${AUX}|that|think|know|believe) )\\b(I|we|they|you|he|she|it|(?:${POSS}|the) (?:${KIN}|team|company|weather|food|hotel|teacher|people)) ((?:also |then |just |really |never |finally )?)(am not|is not|are not|isn't|aren't|don't|do not|doesn't|does not|am|is|are|have|has|${V}|${[...FORM].filter(x=>x[1].k==='s'&&x[1].v!=='be').map(x=>x[0]).join('|')})\\b( (?:\\w+))?`,'gid');
const NOPAST=new RegExp(`\\b(?:to (?:${V}|be)|didn't|did not|could|would|can|should|let|made|help)\\b`,'i'),toPast=(v,subj)=>{v=v.toLowerCase();const pl=/^(we|they|you)$|(parents|friends|people)$/i.test(subj);const B={am:'was',is:'was',are:pl?'were':'was','am not':'was not','is not':'was not','are not':'were not',"isn't":"wasn't","aren't":"weren't","don't":"didn't",'do not':'did not',"doesn't":"didn't",'does not':'did not',have:'had',has:'had'};return B[v]||past(BASE.has(v)?v:FORM.get(v).v)};
const sentences=t=>{const o=[];for(const m of t.matchAll(/[^.!?\n]+(?:[.!?]+|\n|$)/g))if(/\w/.test(m[0]))o.push({s:m[0],i:m.index});return o};
const HE=new RegExp(`(?<!\\b(?:${AUX}|that|if) )\\b(?:he|she|it) (${V})\\b`,'gid');
const tenses=t=>{const out=[],yr=new Date().getFullYear();let ctx=false,end=0;for(const{s,i}of sentences(t)){if(/\n\s*\n/.test(t.slice(end,i)))ctx=false;end=i+s.length;const k=MARK.exec(s),no=!k||(k[2]&&+k[2]>=yr)||MIXED.test(s);
 /* Câu sau trong đoạn kể chuyện đã qua: "she buy" cần thành "bought", không phải "buys" */
 if(no){if(MIXED.test(s))ctx=false;if(ctx)for(const m of s.matchAll(HE)){const v=m[1].toLowerCase(),[a,b]=m.indices[1];if(past(v)!==v&&v!=='like')out.push(mk(i+a,i+b,t,past(v)))}continue}
 ctx=true;let hit=0;
 for(const m of s.matchAll(SUBJ)){if(/\bbut\b/i.test(s.slice(0,m.index)))break;const v=m[3],next=(m[4]||'').trim().toLowerCase();let[a,b]=m.indices[3];const f=FORM.get(next);
  const bare=/^(see|go|do|eat|take|write|give|buy|meet|make|finish|visit|learn|choose|find|lose|send|start|receive)$/.test(next)?next:'';
  if(/^(have|has)$/i.test(v)&&next&&(bare||(f&&/^p/.test(f.k)&&f.v!=='be'))){b=m.indices[4][1];out.push(mk(i+a,i+b,t,past(bare||f.v)))}
  else{const p=toPast(v,m[1]);if(p===v.toLowerCase())continue;out.push(mk(i+a,i+b,t,p))}hit++}
 const first=s.search(/\b(?:went|had|was|were|did|came|got|bought|saw|met|took|made|ate)\b|\b\w{3,}ed\b/);
 if((hit||first>=0)&&!NOPAST.test(s))for(const m of s.matchAll(new RegExp(`\\b(?:and|then) (?:then )?(go|buy|eat|have|see|take|come|make|get|drink|meet|give|find|feel|sleep|speak|bring|become|enjoy|decide|return|watch|visit)\\b`,'gid'))){const[a,b]=m.indices[1];if(hit||a>first)out.push(mk(i+a,i+b,t,past(m[1].toLowerCase())))}}
 return out};
const mk=(a,b,t,to)=>({at:a,from:t.slice(a,b),to,id:'past',type:'Thì của động từ',hint:'Câu có mốc thời gian quá khứ. Động từ ở thì nào?',why:'Có mốc thời gian đã qua nên dùng thì quá khứ đơn.'});

/* ---------- Harper ---------- */
const KIND={Agreement:[AG,'Động từ đã hợp với chủ ngữ chưa?'],Capitalization:['Viết hoa','Xem lại chữ hoa, chữ thường.'],Eggcorn:[W,'Cụm này viết chưa đúng.'],Grammar:['Ngữ pháp','Đọc lại cấu trúc ở chỗ này.'],Malapropism:[W,'Từ này dễ nhầm với một từ khác.'],Punctuation:['Dấu câu','Xem lại dấu câu.'],Redundancy:['Thừa từ','Có thể bỏ bớt từ nào?'],Repetition:['Lặp từ','Có từ bị viết hai lần.'],Spelling:['Chính tả','Từ này viết chưa đúng. Đọc lại từng chữ cái.'],Typo:['Chính tả','Từ này viết chưa đúng. Đọc lại từng chữ cái.'],Usage:[W,'Cụm này người bản ngữ không dùng như vậy.'],WordChoice:['Chọn từ','Từ này đã đúng nghĩa và đúng dạng chưa?'],BoundaryError:['Tách từ','Chỗ này viết liền hay viết rời?'],WordOrder:['Trật tự từ','Thử đổi thứ tự các từ.']};
const PKG='https://cdn.jsdelivr.net/npm/harper.js@3.2.0/dist/';
let linter=null,loading=null,state='idle';
/* CSP của trang có thể chặn fetch('data:…'), nên tự giải mã rồi đưa thẳng cho thư viện, chỉ trong lúc nạp */
const load=()=>loading||=(async()=>{state='loading';const real=window.fetch;try{
 const[m,b]=await Promise.all([import(PKG+'index.js'),import(PKG+'slimBinaryInlined.js')]);
 window.fetch=(u,o)=>{const s=String(u?.url||u);if(!s.startsWith('data:'))return real.call(window,u,o);const r=atob(s.slice(s.indexOf(',')+1)),a=new Uint8Array(r.length);for(let i=0;i<r.length;i++)a[i]=r.charCodeAt(i);return Promise.resolve(new Response(a,{headers:{'content-type':'application/wasm'}}))};
 const l=new m.LocalLinter({binary:b.slimBinaryInlined,dialect:m.Dialect.British});await l.setup();await l.lint('This is a test.',{language:'plaintext'});linter=l;state='ready';return true}
 catch(e){console.warn('Harper:',e?.message||e);state='failed';loading=null;return false}finally{window.fetch=real}})();
const wait=(p,ms)=>Promise.race([p,new Promise(r=>setTimeout(()=>r(false),ms))]);
const harper=async(t,heard)=>{if(!linter)return[];const out=[];let a=[];try{a=await linter.lint(t,{language:'plaintext'})}catch{return[]}
 for(const x of a){try{const k=x.lint_kind();if(!KIND[k]||(heard&&/Capital|Punct|Spell|Typo|Boundary/.test(k)))continue;const g=x.suggestions()[0];if(!g)continue;const w=x.get_problem_text(),sp=x.span();
  let at=[...t].slice(0,sp.start).join('').length;if(t.substr(at,w.length)!==w){at=t.indexOf(w);if(at<0)continue}
  if(/Spelling|Typo/.test(k)&&(/[^\x00-\x7f]/.test(w)||(/^[A-Z]/.test(w)&&!/(^|[.!?\n]\s*)$/.test(t.slice(0,at)))||/^[A-Z\d]{2,}$/.test(w)))continue;
  /* Nhóm "chọn từ" của Harper hay báo nhầm: chỉ nhận các cặp dễ lẫn */
  if(k==='WordChoice'&&!/^(its|it's|their|there|they're|your|you're|then|than|too|loose|lose|affect|effect|whose|who's|quite|quiet|advise|advice|passed|past|of|were|where|weather|whether)$/i.test(w))continue;
  if(/Spelling|Typo/.test(k)&&(/[- ]/.test(w)||t[at-1]==='-'||t[at+w.length]==='-'||(/^[A-Z]/.test(w)&&/^ [A-Z]/.test(t.slice(at+w.length)))||/^unspoil|^learn/.test(w)))continue;
  const r=g.get_replacement_text(),kind=g.kind(),to=kind===1?'':kind===2?w+r:r;if(to===w||(k==='Capitalization'&&to===to.toUpperCase())||(k==='Usage'&&/\bfew$/.test(to)))continue;
  const[type,hint]=KIND[k],tip=x.message().replace(/`/g,'"');out.push({at,from:w,to,id:'h:'+k,type,hint,why:k==='Spelling'?'Từ này không có trong từ điển tiếng Anh.':type+'. Ghi chú của bộ kiểm tra: '+tip})}catch{}}
 return out};

/* ---------- gom lỗi ---------- */
const clean=t=>String(t||'').replace(/[‘’ʼ]/g,"'").replace(/\u00a0/g,' ');
const own=(t,heard)=>{const out=tenses(t);for(const r of COMP){if(r.wr&&heard)continue;for(const m of t.matchAll(r.x)){let to=typeof r.to==='function'?r.to(m):r.to.replace(/\$(\d)/g,(_,n)=>m[n]||'');if(to==null)continue;
  let[a,b]=m.indices[r.g||0],from=t.slice(a,b);if(!from)continue;
  const tr=/\s$/.exec(from);if(tr&&/\s$/.test(to)){from=from.slice(0,-1);to=to.slice(0,-1);b--}
  if(!r.cs&&/^[A-Z]/.test(from)&&/^[a-z]/.test(to)&&!/^I\b/.test(from))to=to[0].toUpperCase()+to.slice(1);
  if(to===from)continue;out.push({at:a,from,to:to.trim()===''?'':to,raw:to,id:r.id,type:r.t,hint:r.h,why:r.w})}}
 return out};
const errors=async(text,{heard=false,max=40}={})=>{const t=clean(text),out=[];for(const e of[...own(t,heard),...await harper(t,heard)]){const b=e.at+e.from.length;if(!out.some(x=>e.at<x.at+x.from.length&&b>x.at))out.push(e)}
 return out.sort((a,b)=>a.at-b.at).slice(0,max).map(e=>({...e,from:text.substr(e.at,e.from.length)}))};
const apply=(text,ed)=>{let o='',p=0;for(const e of ed){o+=text.slice(p,e.at)+(e.raw??e.to);p=e.at+e.from.length}return(o+text.slice(p)).replace(/ {2,}/g,' ').replace(/ ([,.!?])/g,'$1').replace(/(^|[.!?]\s+)([a-z])/g,(_,a,b)=>a+b.toUpperCase())};

/* ---------- từ vựng theo trình độ ---------- */
const ADV={3:'achieve affect aim alternative appropriate approach aspect assume attitude attract available aware balance behaviour benefit challenge circumstances colleague commit community compare compete complex concentrate concern conclude consequence considerable contribute convince crucial current deadline decrease define demand demonstrate despite determine effective efficient emerge emphasise encourage ensure environment essential establish estimate eventually evidence evolve expand expense factor flexible focus frequently furthermore generate global gradually guarantee highlight identify impact implement impress income increasingly independent individual influence inform initial innovation insist inspire instance intend invest involve issue largely likely maintain majority measure method moreover motivate negotiate obvious occur opportunity option overcome particularly perform perspective policy potential practical previous priority process productive professional promote propose prove pursue rarely realistic recognise reduce reflect regarding regret reliable rely remarkable remote replace require resource responsible reveal significant similarly solution source specific strategy strengthen stress struggle succeed sufficient suitable support surround sustainable therefore threat throughout tend transform trend unfortunately update urban various vital whereas widely workload'.split(' '),
4:'abundant accelerate accommodate accountable acknowledge acute adhere adverse advocate alleviate allocate ambiguous ample arbitrary arguably articulate ascertain assertion attain attribute autonomy bias broaden coherent coincide collaborative compelling complacent comprehensive compromise conceive concise confront conscientious consensus constitute constraint contemplate contend contentious controversial conversely credible cultivate cumbersome curb daunting debatable deem deliberate depict detrimental deteriorate devise dilemma discrepancy disparity disregard diminish discern disrupt diverse drawback elaborate elicit eloquent embark embrace empirical endeavour endorse enhance entail equitable erode exacerbate exemplify explicit exploit facilitate feasible flawed foster fundamental genuine grasp hinder hypothesis illuminate imperative implication implicit impose incentive inclined incorporate indispensable inevitable inherent inhibit initiative insight integral integrity intricate intrinsic intuitive justify legitimate leverage likewise meticulous mitigate mundane nevertheless nonetheless notion notwithstanding nuance obsolete ostensibly outweigh overlook paradox paramount perceive perpetuate pervasive plausible pragmatic precede precedent predominantly prevalent profound prone prudent reconcile reinforce reluctant resilient rigorous scrutiny seldom shortcoming simultaneously spark stem stringent subsequent substantial subtle superficial tackle tangible tedious thereby thorough thrive trigger ubiquitous undermine underlying undertake unprecedented unveil uphold viable vulnerable warrant whereby wary'.split(' ')};
const root=w=>{w=w.toLowerCase().replace(/'s$/,'');if(FORM.has(w))return FORM.get(w).v;if(PL.has(w))return PL.get(w);return w};
const roots=w=>{const r=root(w),o=[r];for(const[a,b]of[[/ies$/,'y'],[/es$/,''],[/s$/,''],[/ed$/,''],[/ed$/,'e'],[/ing$/,''],[/ing$/,'e'],[/ly$/,''],[/ily$/,'y'],[/s$/,'']])if(a.test(r)&&r.length>4)o.push(r.replace(a,b));return o};
let LEXI=null;const lexicon=()=>{if(LEXI)return LEXI;const m=new Map(),put=(s,n)=>{for(const w of s.match(/[A-Za-z][a-z']+/g)||[]){const r=root(w);if(!m.has(r))m.set(r,n)}};
 ['A2','B1','B2','C1'].forEach((l,i)=>{const n=i+1,b=window.BAI?.[l];put(b?.n||'',n);for(const x of(b?.l||'').split('\n'))for(const y of x.split('|').slice(1))put(/[^\x00-\x7f]/.test(y.replace(/…/g,''))?(y.split('=')[1]||''):y,n);for(const x of(window.TV?.[l]||'').split('\n')){const p=x.split('|');put((p[0]||'')+' '+(p[3]||''),n)}});
 for(const n of[3,4])for(const w of ADV[n])m.set(w,n);return LEXI=m};
const wordLevel=w=>{const m=lexicon();let best=null;for(const r of roots(w)){const n=m.get(r);if(n&&(best==null||n<best))best=n;if(ADV[3].includes(r))return 3;if(ADV[4].includes(r))return 4}return best};
const STOP=new Set("a an the and or but so if of in on at to for from by with about as into than then that this these those it its is are am was were be been being do does did done have has had not no yes i you he she we they me him her us them my your his our their mine what which who whom when where why how can could will would should may might must there here very too also just all any some more most much many other one two i'm it's don't".split(' '));

/* ---------- cấu trúc, từ nối ---------- */
const PPS='(?:\\w{3,}ed|'+alt([...IRR.map(x=>x[2])])+')';
const STRUCT=[['quá khứ đơn',1,`\\b(?:I|we|they|he|she|it|you) (?:was|were|went|had|did|${alt(IRR.map(x=>x[1]))}|\\w{3,}ed)\\b`],['tương lai',1,"\\b(?:will|going to) \\w+"],['so sánh',1,"\\b(?:more \\w+ than|\\w+er than|the most \\w+|the \\w+est)\\b"],['mệnh đề because / when',1.3,"\\b(?:because|when|after|before)\\b (?:I|we|they|he|she|it|you|the|my|there)\\b"],
 ['hiện tại hoàn thành',2,`\\b(?:have|has|'ve)(?: (?:never|ever|already|just|always|also))? (?:been|${PPS})\\b`],['điều kiện loại 1',2,"\\bif\\b[^.!?]{4,80}\\b(?:will|can|should)\\b"],['mệnh đề quan hệ',2.2,"\\w+,? (?:who|which|whose|where) \\w+"],['bị động',2.6,`\\b(?:is|are|was|were|be|been|being) (?:\\w+ly )?${PPS} (?:by|in|to|at|for|on|as|with)\\b`],['đối lập although / while',2.4,"\\b(?:although|even though|whereas|while|despite|in spite of)\\b"],
 ['điều kiện loại 2',3,"\\bif\\b[^.!?]{4,80}\\bwould\\b|\\bwould\\b[^.!?]{4,80}\\bif\\b"],['quá khứ hoàn thành',3,`\\bhad (?:\\w+ly |never |already |just )?(?:been|${PPS})\\b`],['modal hoàn thành',3.4,"\\b(?:should|could|would|might|must) (?:not )?have \\w+(?:ed|en|ne|wn|t|d|e)\\b"],['not only … but also',3,"\\bnot only\\b[^.!?]+\\bbut\\b"],['mệnh đề phân từ',3.4,"(?:^|[.!?]\\s+)(?:Having|Being|Given|Compared|Faced|Based|\\w{4,}ing) [^.!?,]{3,60}, (?:I|we|they|he|she|it|the|this|many)\\b"],['so … that',2.6,"\\bso \\w+ that\\b"],
 ['đảo ngữ',4.6,"\\b(?:Not only|Rarely|Seldom|Never|Little|Only (?:when|then|by|after)|Had|Were|Should|No sooner|Under no circumstances|Nowhere) (?:[^.!?]{0,40} )?(?:did|do|does|have|has|had|is|was|are|were|can|could|will|would|I|we|they|he|she|it) (?:I|we|they|he|she|it|the|there|not|been|been|to)\\b",'cs'],['câu chẻ',3.8,"\\b(?:What|It) (?:\\w+ ){1,5}(?:is|was) (?:that|not|the fact|how)\\b"],['mệnh đề danh từ',2.8,"\\b(?:whether|the fact that|the extent to which|the way in which)\\b"]].map(([n,l,r,cs])=>({n,l,x:new RegExp(r,cs?'g':'gi')}));
const LINK={1:['and','but','so','because','then','or','first'],2:['also','however','for example','after that','finally','when','if','second','while','as well','in my opinion','although','secondly','firstly','next','before','instead'],3:['therefore','moreover','in addition','as a result','on the other hand','for instance','furthermore','in contrast','despite','in conclusion','overall','such as','even though','unless','so that','in fact','otherwise','meanwhile','due to','to sum up','whereas'],4:['nevertheless','nonetheless','consequently','conversely','that said','notwithstanding','thereby','whereby','by contrast','to some extent','in light of','provided that','given that','arguably','admittedly','be that as it may','not least','as opposed to','rather than']};

/* ---------- nâng cấp từ ---------- */
const UP=`very good|excellent|The food was excellent.
very bad|terrible|We had terrible weather.
very big|huge|They live in a huge house.
very small|tiny|Her office is tiny.
very tired|exhausted|I was exhausted after the trip.
very happy|delighted|She was delighted with the result.
very sad|heartbroken|He was heartbroken when they left.
very important|essential|Good planning is essential.
very interesting|fascinating|It was a fascinating talk.
very beautiful|stunning|The view from the top is stunning.
very difficult|challenging|It was a challenging project.
very hot|boiling|It is boiling in here.
very cold|freezing|The water was freezing.
very hungry|starving|Let us eat, I am starving.
very angry|furious|The customer was furious.
very busy|snowed under|I am snowed under with work this week.
very expensive|costly|Repairs can be costly.
very cheap|affordable|They sell affordable clothes.
very easy|straightforward|The process is straightforward.
very fast|rapid|The city has seen rapid growth.
very crowded|packed|The train was packed this morning.
very clean|spotless|The kitchen was spotless.
a lot of people|a large number of people|A large number of people use the app.
a lot of problems|a range of problems|We faced a range of problems.
I think|I believe|I believe this is the better option.
in conclusion|overall|Overall, the benefits are clear.
nowadays|these days|These days, most people shop online.
many people|a great many people|A great many people agree with this.
get better|improve|My English has started to improve.
get worse|deteriorate|The situation could deteriorate.
make better|enhance|This will enhance the user experience.
solve the problem|tackle the problem|We need to tackle the problem early.
think about|consider|You should consider both options.
find out|discover|We discovered the cause yesterday.
good for health|beneficial to health|Walking is beneficial to health.
bad for|harmful to|Smoking is harmful to your lungs.
because of|due to|The flight was delayed due to fog.
big problem|major issue|Traffic is a major issue here.
good idea|sensible idea|Leaving early is a sensible idea.
more and more|increasingly|People are increasingly worried about prices.`.split('\n').map(x=>x.split('|'));

/* ---------- chấm ---------- */
const LV=['A1','A2','B1','B2','C1','C2'],WANT={A2:1,B1:2,B2:3,C1:4};
const clamp=(x,a,b)=>Math.max(a,Math.min(b,x)),half=x=>Math.round(clamp(x,0,10)*2)/2,name=n=>LV[Math.floor(n)]+(n%1?'+':'');
const count=(t,a)=>a.filter(x=>new RegExp('\\b'+x+'\\b','i').test(t));
const vn=x=>String(x).replace('.',',');
const measure=(text,ed,{heard,task=''}={})=>{const t=clean(text),W=(t.match(/[A-Za-z][A-Za-z']*/g)||[]).map(x=>x.toLowerCase()),n=W.length||1;
 const st=sentences(t).filter(x=>/\w+ \w+/.test(x.s)),punct=/[.!?]/.test(t.trim().slice(0,-1))||n<25;
 const clause=(t.match(/\b(?:and|but|so|because|when|if|which|who|that|although|while)\b/gi)||[]).length+1;
 const avg=heard&&!punct?clamp(n/clause*1.4,4,16):n/Math.max(1,st.length);
 const types=[...new Set(W.filter(w=>!STOP.has(w)&&w.length>2).map(root))],lv=types.map(wordLevel),known=lv.filter(x=>x).length;
 const hi=lv.filter(x=>x>=3).length/Math.max(1,types.length),top=lv.filter(x=>x===4).length/Math.max(1,types.length);
 const lex=clamp(1+hi*7+top*6,0.6,5);
 const seen=STRUCT.filter(s=>(s.x.lastIndex=0,s.x.test(t))).sort((a,b)=>b.l-a.l),str=seen.length?clamp(seen.slice(0,3).reduce((a,s)=>a+s.l,0)/3+Math.max(0,seen.length-3)*.15,0.4,5):.4;
 const links=[1,2,3,4].map(k=>count(t,LINK[k])),link=clamp(links[0].length*.3+links[1].length*.45+links[2].length*.8+links[3].length*1.2,0,5);
 const minor=ed.filter(e=>/Viết hoa|Dấu câu|Chính tả|Mạo từ/.test(e.type)).length,rate=(ed.length-minor*.5)/n*100;
 const key=[...new Set((task.toLowerCase().match(/[a-z]{4,}/g)||[]).filter(w=>!STOP.has(w)&&!/^(write|describe|explain|give|your|people|think|about|tell|say|some|email|short|reasons?|examples?|include|discuss|opinion|talk|friend|would|should)$/.test(w)).flatMap(roots))],mine=new Set(W.flatMap(roots)),on=key.filter(k=>mine.has(k)).length;
 return{n,sents:st.length,avg,types:types.length,known:known/Math.max(1,types.length),hi,lex,seen,str,links,link,rate,errs:ed.length,ttr:types.length/Math.sqrt(2*n),key:key.length,on,long:st.filter(x=>x.s.split(/\s+/).length>38).length,paras:t.split(/\n\s*\n/).length}};
const cefr=m=>{const len=clamp((m.avg-5)/3.4,0,5);let x=(.34*m.lex+.3*m.str+.2*len+.16*m.link)*.95;x-=clamp((m.rate-1.5)*.07,0,1.3);if(m.n>=40)x=Math.max(x,.5);const cap=m.n<20?1.5:m.n<40?2.5:m.n<70?3.5:m.n<110?4.5:5;return Math.round(clamp(x,0,cap)*2)/2};
const whyCefr=(m,x)=>{const s=m.seen.slice(0,2).map(y=>y.n),a=[`Câu dài trung bình ${Math.round(m.avg)} từ`,`${Math.round(m.hi*100)}% từ vựng ở mức B2 trở lên`];if(s.length)a.push('có dùng '+s.join(' và '));a.push(`khoảng ${vn(Math.round(m.rate*10)/10)} lỗi trên 100 từ`);
 const need=[];if(m.rate>6)need.push('giảm lỗi ngữ pháp cơ bản');if(m.str<x+.3)need.push(x<2?'thử nối ý bằng "because, when, if"':x<3?'thêm mệnh đề quan hệ, câu bị động hoặc hiện tại hoàn thành':'thêm câu điều kiện loại 2, 3 hoặc đảo ngữ');if(m.lex<x+.5)need.push('dùng từ cụ thể hơn thay cho từ chung chung');if(m.link<2)need.push('thêm từ nối như "however", "as a result"');
 return a.join(', ')+'. Để lên mức kế tiếp: '+(need.slice(0,2).join(' và ')||'giữ độ chính xác khi viết dài hơn')+'.'};
/* opt: task, want (số từ gợi ý), lv, heard (lời nói ghi thành chữ), wpm, kind: write | talk | three | chat */
const grade=async(text,opt={})=>{const ed=await errors(text,opt),m=measure(text,ed,opt),T=WANT[opt.lv]||2;
 if(/[ăâđêôơưạảấầẩẫậắằẳẵặẹẻẽếềểễệịỉĩọỏốồổỗộớờởỡợụủũứừửữựỳỵỷỹ]/i.test(text)&&(text.match(/[^\x00-\x7f]/g)||[]).length>text.length*.06||(m.n>=8&&m.known<.3))return{bad:true};
 const x=cefr(m),spoken=opt.kind!=='write',want=opt.want||(spoken?90:100),ratio=clamp(m.n/want,0,1.1);
 const grammar=half(Math.max(1,9.2-.9*Math.pow(m.rate,.75))),vocabulary=half(6.4+(m.lex-T)*1.3+(m.ttr-4)*.35),rel=m.key?clamp(m.on/Math.min(3,m.key),0,1):1;
 const task=half(2.2+ratio*4.6+rel*2.4),coherence=half(5.6+(m.link-T*.7)*1.1+(m.long?-1:0)+(m.avg<5?-1:0)+(m.sents>2||heardOk(opt)?.8:0));
 const scores={task};if(!spoken)scores.coherence=coherence;else if(opt.wpm)scores.fluency=half(opt.wpm<50?3+opt.wpm/25:opt.wpm<110?5+(opt.wpm-50)/20:opt.wpm<=180?8.5:7.5);
 scores.vocabulary=vocabulary;scores.grammar=grammar;const v=Object.values(scores),overall=half(v.reduce((a,b)=>a+b,0)/v.length);
 const NAME={task:'Đáp ứng đề',coherence:'Mạch lạc',fluency:'Tốc độ nói',vocabulary:'Từ vựng',grammar:'Ngữ pháp'},ord=Object.entries(scores).sort((a,b)=>b[1]-a[1]),cnt={};for(const e of ed)cnt[e.type]=(cnt[e.type]||0)+1;const worst=Object.entries(cnt).sort((a,b)=>b[1]-a[1])[0];
 let summary=`Tốt nhất: ${NAME[ord[0][0]].toLowerCase()}. `;summary+=worst?`Sửa trước: ${worst[0].toLowerCase()} (${worst[1]} chỗ).`:ratio<.6?`Chưa tìm thấy lỗi. Bài còn ngắn, thử viết thêm ý (${m.n} / khoảng ${want} từ).`.replace('viết',spoken?'nói':'viết'):'Chưa tìm thấy lỗi nào.';
 if(worst&&ratio<.5)summary+=' Bài còn ngắn so với yêu cầu.';if(m.long&&!spoken)summary+=' Có câu quá dài, nên tách ra.';
 const low=clean(text).toLowerCase(),upgrades=UP.filter(u=>new RegExp('\\b'+u[0].toLowerCase()+'\\b').test(low)&&!ed.some(e=>e.from.toLowerCase().includes(u[0].toLowerCase()))).slice(0,4).map(([word,better,example])=>({word,better,example}));
 return{by:'may',full:state==='ready',overall,cefr:m.n<20?null:name(x),cefr_why:whyCefr(m,x),scores,summary,edits:ed.map(({raw,...e})=>e),improved:ed.length?apply(text,ed):'',upgrades,m:{n:m.n,avg:+m.avg.toFixed(1),rate:+m.rate.toFixed(1),lex:+m.lex.toFixed(2),str:+m.str.toFixed(2),link:+m.link.toFixed(2),x}}};
const heardOk=o=>!!o.heard;

/* ---------- kiểm tra bản tự sửa ---------- */
const flat=s=>clean(s).toLowerCase().replace(/[^a-z0-9']+/g,' ').trim();
const recheck=async(oldText,edits,newText)=>{const now=await errors(newText),N=' '+flat(newText)+' ',key=x=>x.type+'|'+flat(x.from),left={};for(const x of now)left[key(x)]=(left[key(x)]||0)+1;return edits.map(e=>{const at=e.at??oldText.indexOf(e.from),pre=flat(oldText.slice(0,at)).split(' ').slice(-2).join(' '),post=flat(oldText.slice(at+e.from.length)).split(' ').slice(0,2).join(' '),ctx=(' '+[pre,flat(e.from),post].filter(Boolean).join(' ')+' ');
  const caps=e.type==='Viết hoa'||flat(e.from)===flat(e.to),again=left[key(e)]>0;if(again)left[key(e)]--;
  if(again||(!caps&&N.includes(ctx)))return{ok:false,note:'Chỗ này chưa đổi.'};
  const near=now.find(x=>{const p=flat(newText.slice(0,x.at)).split(' ').slice(-2).join(' ');return p&&p===pre&&!edits.some(y=>y!==e&&flat(y.from)===flat(x.from))});
  return near?{ok:false,note:`Đã đổi, nhưng vẫn còn vấn đề: ${near.type.toLowerCase()}.`}:{ok:true,note:''}})};

/* ---------- mẫu câu và từ vựng ---------- */
const EXP=[[/\b(i)'m\b/g,'$1 am'],[/\b(can)'t\b/g,'cannot'],[/\bwon't\b/g,'will not'],[/n't\b/g,' not'],[/\blet's\b/g,'let us'],[/'re\b/g,' are'],[/'ve\b/g,' have'],[/'ll\b/g,' will'],[/'d\b/g,' would'],[/\b(it|that|what|there|he|she|who|how|where)'s\b/g,'$1 is'],[/\bcan not\b/g,'cannot']];
const full=s=>{s=clean(s).toLowerCase();for(const[a,b]of EXP)s=s.replace(a,b);return s.replace(/[^a-z0-9']+/g,' ').trim()};
const pattern=(p,text)=>{const parts=p.replace(/\+\s*[^…,?]*/g,'…').replace(/\([^)]*\)/g,'…').split('…').map(full).filter(Boolean);if(!parts.length)return false;return new RegExp('\\b'+parts.map(x=>x.replace(/'/g,"'?")).join('\\b.*?\\b')+'\\b').test(full(text))};
const uses=(word,form,text)=>{const t=' '+full(text)+' ';if(form&&t.includes(' '+full(form)+' '))return true;
 const re=full(word).split(' ').map(w=>{const o=new Set([w,s3(w),plural(w),past(w),pp(w),ing(w)]);if(/^be$/.test(w))for(const x of['am','is','are','was','were'])o.add(x);return'(?:'+[...o].join('|')+')'}).join('(?: \\w+){0,3}? ');return new RegExp(' '+re+' ').test(t)};
return{load:(ms=45000)=>linter?Promise.resolve(true):wait(load(),ms),get state(){return state},errors,grade,recheck,pattern,uses}})();
