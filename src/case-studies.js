export const caseStudies = [
  {
    title: "Planning a Migration and Its Business Case",
    domain: 1,
    lead: "ဆေးခန်းတစ်ခုရဲ့ application သုံးခုကို ဘယ်ဟာအရင်ရွှေ့မလဲ၊ ရွှေ့ရင် ဘာအကျိုးရှိမလဲဆိုတာ ဆုံးဖြတ်ကြည့်ပါ။",
    sections: [
      [
        "Start with the business outcome",
        "ဆေးခန်းက appointment စနစ်အသစ်ကို တစ်နှစ်အတွင်း ဆိုင်ခွဲငါးခုမှာ သုံးချင်တယ်။ ဘယ် EC2 instance ဝယ်မလဲဆိုတာထက် လက်ရှိ server တစ်လုံးအတွက် ဘယ်နှပတ်စောင့်ရလဲ၊ ဆိုင်ခွဲအသစ်တစ်ခု စတင်ဖို့ ဘယ်လောက်ကြာလဲ အရင်မှတ်ပါ။ ရွှေ့ပြီးနောက် အချိန်တိုလာမှုကို ဒီအခြေခံကိန်းဂဏန်းနဲ့ နှိုင်းမှသာ agility တိုးလာမှုကို ပြနိုင်မယ်။",
      ],
      [
        "Build a fair comparison",
        "တစ်နှစ်စာ ဥပမာအနေနဲ့ hardware အသုံးစရိတ် ၁၂,၀၀၀၊ မီးနဲ့နေရာ ၃,၀၀၀၊ စီမံခန့်ခွဲမှု ၅,၀၀၀ ဆိုရင် onsite TCO က ၂၀,၀၀၀ ပါ။ Cloud သုံးခ ၁၃,၀၀၀၊ ကျန်ရှိတဲ့ စီမံခန့်ခွဲမှု ၃,၀၀၀ နဲ့ တစ်ကြိမ်ရွှေ့ပြောင်းခ ၆,၀၀၀ ဆိုရင် ပထမနှစ် ၂၂,၀၀၀၊ သုံးစွဲမှုတူတဲ့ ဒုတိယနှစ် ၁၆,၀၀၀ ဖြစ်တယ်။ နှစ်နှစ်စာကို နှစ်ဖက်စလုံး တွက်ကြည့်ပါ။ ဒါတွေက သင်ခန်းစာအတွက် သတ်မှတ်ထားတဲ့ နံပါတ်တွေပါ။",
      ],
      [
        "Give each workload its own decision",
        "ပိတ်တော့မယ့် report server ကို အရင်ရွှေ့ရင် အသုံးမရှိတဲ့ software အတွက် နှစ်ခါကုန်မယ်။ Dependencies နဲ့ ပိုင်ရှင်ကို စစ်ပြီး retire လုပ်ပါ။ စက်ပစ္စည်းနဲ့ onsite မှာ တွဲနေတဲ့ app ကို retain လုပ်နိုင်တယ်။ Deadline တင်းတဲ့ VM ကို rehost လုပ်နိုင်ပေမယ့် OS patching တာဝန်က customer ဘက်မှာ ကျန်တယ်။ Managed database သို့ replatform လုပ်မှ host ထိန်းရတဲ့အလုပ် လျော့လာမယ်။",
      ],
      [
        "Assign the adoption work",
        "CAF မှာ Business က ရလဒ်နဲ့တန်ဖိုး သတ်မှတ်တယ်။ People က ကျွမ်းကျင်မှုနဲ့အဖွဲ့အပြောင်းအလဲ၊ Governance က ဆုံးဖြတ်ပိုင်ခွင့်နဲ့ risk၊ Platform က အဖွဲ့တွေသုံးမယ့် cloud အခြေခံ၊ Security က ကာကွယ်မှုနဲ့ access၊ Operations က နေ့စဉ်လည်ပတ်မှုကို တာဝန်ယူတယ်။ ဥပမာ backup နည်းပညာ ရှိပြီးသားဖြစ်ပေမယ့် ညဘက် recovery ကို ဘယ်သူလုပ်မလဲဆိုတာက Operations ဆိုင်ရာ မေးခွန်းပါ။",
      ],
    ],
    tip: "ဆုံးဖြတ်တဲ့အခါ workload၊ အချိန်ကာလနဲ့ အောင်မြင်မှုတိုင်းတာမယ့် အချက်ကို အရင်ရေးပါ။",
    quiz: [
      [
        "Using the lesson’s assumptions, what is the two-year cloud TCO?",
        ["32,000","38,000","40,000","44,000"],
        1,
        "ပထမနှစ် ၂၂,၀၀၀ နဲ့ ဒုတိယနှစ် ၁၆,၀၀၀ ပေါင်းရင် ၃၈,၀၀၀ ပါ။ ရွှေ့ပြောင်းခက တစ်ကြိမ်ပဲ ပေးရတယ်။",
      ],
      [
        "A migration sponsor asks who will own on-call procedures after launch. Which CAF perspective addresses this?",
        ["People","Business","Operations","Platform"],
        2,
        "On-call နဲ့ incident response က နေ့စဉ်လည်ပတ်မှုဆိုင်ရာ အလုပ်ပါ။",
      ],
      [
        "Which outcome should a clinic measure to evaluate deployment agility?",
        ["Time to open a new branch environment","Total number of IAM policies","Size of the database","Number of AZs in the Region"],
        0,
        "ပန်းတိုင်က ဆိုင်ခွဲအသစ် အမြန်စတင်ဖို့ဖြစ်လို့ environment ပြင်ဆင်ချိန်ကို အရင်နဲ့အခု ယှဉ်ပါ။",
      ],
    ],
    source: "https://docs.aws.amazon.com/prescriptive-guidance/latest/large-migration-guide/migration-strategies.html",
    sourceName: "AWS migration strategies",
    relatedLesson: 12,
  },
  {
    title: "Following an Access Request Across Accounts",
    domain: 2,
    lead: "ကုမ္ပဏီဝန်ထမ်း၊ application နဲ့ အခြား account က auditor တို့ကို ယာယီခွင့်ပြုချက် ပေးပုံကို လိုက်ကြည့်ပါ။",
    sections: [
      [
        "Separate sign-in from permission",
        "လစာဌာနဝန်ထမ်းက corporate login နဲ့ MFA အောင်မြင်ပြီး AWS portal ထဲရောက်တယ်။ ဒါက ဘယ်သူဖြစ်ကြောင်း အတည်ပြုတဲ့ authentication ပါ။ Payroll bucket ထဲက ဖိုင်ကို ဖတ်လို့ရမရက authorization ဖြစ်ပြီး သတ်မှတ်ပေးထားတဲ့ role ရဲ့ permission ပေါ် မူတည်တယ်။ MFA ပြီးသွားတာကြောင့် bucket အားလုံး ဖတ်လို့ရမှာ မဟုတ်ပါ။",
      ],
      [
        "Follow the credential",
        "ဝန်ထမ်းခန့်ထားမှု ပြီးဆုံးတဲ့အခါ ရှိပြီးသား corporate identity ကို ဗဟိုကနေ စီမံချင်ရင် federation နဲ့ IAM Identity Center ကို သုံးနိုင်တယ်။ EC2 ပေါ်က payroll application အတွက်တော့ ဝန်ထမ်း login ကို မသုံးပါ။ Instance role က temporary credentials ရစေပြီး role policy ထဲမှာ သတ်မှတ်ထားတဲ့ resource နဲ့ action ကိုပဲ သုံးနိုင်စေတယ်။ Database password လို application secret ကို rotate လုပ်ဖို့က Secrets Manager ရဲ့ အလုပ်ပါ။",
      ],
      [
        "Cross the account boundary",
        "Account A က auditor ဟာ Account B ရဲ့ AuditReader role ကို ယူချင်တယ်။ ပုံမှန် cross-account flow မှာ A ဘက်က auditor ကို အဲဒီ role အတွက် AssumeRole ခွင့်ပေးရမယ်။ B ဘက် role ရဲ့ trust policy က A ဘက် caller ကို ယုံကြည်ရမယ်။ ဒီနှစ်ချက်ပြည့်ရင် temporary session ရပြီး ဘာဖတ်လို့ရမလဲဆိုတာ B ဘက် role permission က ဆုံးဖြတ်တယ်။",
      ],
      [
        "Apply an organization limit",
        "Member account က role ကို administrator policy ပေးထားတောင် သက်ဆိုင်တဲ့ SCP က action ကို explicit deny လုပ်ထားရင် ပယ်ချခံရမယ်။ SCP က အဖွဲ့လိုက် သုံးနိုင်မယ့် အခွင့်အရေး အပေါ်ဆုံးဘောင် သတ်မှတ်တာပါ။ SCP ထဲက deny ကို ဖယ်လိုက်ရုံနဲ့ role အသစ်တစ်ခုမှာ အလိုအလျောက် access မရပါ။ အဲဒီ role အတွက် allow ပေးထားတာ ရှိရမယ်။",
      ],
    ],
    tip: "မေးခွန်းကို ဘယ်သူဝင်သလဲ၊ ဘယ် role ယူသလဲ၊ အဲဒီ role ဘာလုပ်လို့ရသလဲ၊ အပေါ်က deny ရှိသလားဆိုပြီး ဖတ်ပါ။",
    quiz: [
      [
        "An auditor can assume the target role but cannot list a required bucket. Which setting defines the actions granted to that role?",
        ["Its display name","The auditor’s MFA device","Its permissions policy","The company sign-in page"],
        2,
        "Role ယူလို့ရပြီးသားဖြစ်လို့ လုပ်ခွင့်ပေးထားတဲ့ action နဲ့ resource ကို စစ်ပါ။",
      ],
      [
        "A member account removes an SCP deny. A new IAM role has no policies granting the requested action. What happens?",
        ["Access remains implicitly denied","Access is globally enabled","The caller becomes root","Every account inherits read access"],
        0,
        "SCP က ဘောင်ပဲ သတ်မှတ်တယ်။ ဒီ role ကို action အတွက် allow မပေးထားပါ။",
      ],
      [
        "Which TWO requirements concern authentication?",
        ["Verify the employee’s second factor","Limit reads to one bucket","Identify the person signing in","Deny deletion in all member accounts","Allow billing access only"],
        [0,2],
        "Identity နဲ့ MFA ကို စစ်တာက authentication၊ action နဲ့ resource ကို ကန့်သတ်တာက authorization ဖြစ်တယ်။",
      ],
    ],
    source: "https://docs.aws.amazon.com/organizations/latest/userguide/orgs_manage_policies_scps.html",
    sourceName: "AWS Organizations service control policies",
    relatedLesson: 13,
  },
  {
    title: "Building an Audit Trail and Responding to Findings",
    domain: 2,
    lead: "ဖိုင်ရယူမှု မအောင်မြင်တဲ့ ဖြစ်ရပ်တစ်ခုမှာ ဘယ်မှတ်တမ်းကို ဘာကြောင့်ကြည့်ရမလဲဆိုတာ လေ့လာပါ။",
    sections: [
      [
        "Start with a symptom",
        "နံနက် ၉ နာရီမှာ application error အရေအတွက် မြင့်လာတယ်။ CloudWatch metric က ဘယ်အချိန်မှာ ဘယ်လောက်တက်လဲ ပြတယ်။ Threshold ကျော်ရင် alarm က သတိပေးနိုင်တယ်။ Application log ထဲက AccessDenied က ဘာပြဿနာတက်လဲဆိုတာ ရှင်းပေးတယ်။ ဒီသက်သေတွေက permission ပြောင်းခဲ့သူကိုတော့ မဖော်ထုတ်ရသေးပါ။",
      ],
      [
        "Reconstruct a change",
        "မနေ့က bucket policy ကို ဘယ် role ပြောင်းခဲ့လဲဆိုရင် CloudTrail management event မှာ API၊ caller နဲ့ အချိန်ကို ကြည့်ပါ။ ပြီးခဲ့တဲ့ အင်္ဂါနေ့မှာ resource ရဲ့ configuration ဘယ်လိုရှိခဲ့လဲဆိုရင် သက်ဆိုင်တဲ့ resource ကို အဲဒီအချိန်ကတည်းက recording ဖွင့်ထားတဲ့ AWS Config history ကို ကြည့်ပါ။ Audit လုပ်မယ့်အချိန်ရောက်မှ recording စဖွင့်ရင် အရင်သက်သေကို ပြန်ဖန်တီးလို့ မရပါ။",
      ],
      [
        "Choose what to record",
        "Bucket policy ပြောင်းတာက bucket ကို စီမံတဲ့ management event ဖြစ်တယ်။ Object တစ်ခုရဲ့ GetObject ကို ဘယ်သူခေါ်လဲဆိုတာက data event ဖြစ်တယ်။ ပုံမှန် CloudTrail Event history မှာ management events ကို ကြည့်နိုင်တယ်။ လိုအပ်တဲ့ object access အတွက် data events ကို ကြိုရွေးပြီး မှတ်တမ်းတင်ထားရတယ်။ စစ်ဆေးဖို့လိုတဲ့ bucket နဲ့ ကာလကို အရင်သတ်မှတ်ပါ။",
      ],
      [
        "Turn evidence into a decision",
        "GuardDuty ရဲ့ finding က သံသယဖြစ်စရာ activity ကို ညွှန်ပြတယ်။ Security Hub က security findings တွေကို စုပေါင်းကြည့်နိုင်စေတယ်။ ဘယ် bucket ထဲ sensitive data ပါလဲ သိဖို့ Macie၊ package အားနည်းချက်ရှိမရှိ သိဖို့ Inspector ကို ကြည့်ပါ။ AWS ရဲ့ independent compliance report ကိုတော့ Artifact မှာ ရနိုင်တယ်။ ကိုယ့် app မှာ data access သတ်မှတ်ပုံကို ကိုယ့်သက်သေနဲ့ပဲ ပြရမယ်။",
      ],
    ],
    tip: "Symptom၊ API caller၊ အရင် configuration၊ object access နဲ့ AWS ရဲ့ audit report ဆိုပြီး လိုအပ်တဲ့ သက်သေကို အရင်သတ်မှတ်ပါ။",
    quiz: [
      [
        "A team must identify future reads of individual objects in one S3 bucket. What should it configure?",
        ["Only a CPU alarm","CloudTrail data events for that bucket","An AWS Artifact agreement","Only consolidated billing"],
        1,
        "GetObject က data event ပါ။ Management event history တစ်ခုတည်းနဲ့ မလုံလောက်ပါ။",
      ],
      [
        "A reviewer asks for the setting of a recorded resource on a past date. Which evidence best answers that question?",
        ["A GuardDuty severity level","A billing export","A current screenshot","Its AWS Config timeline"],
        3,
        "Config က မှတ်တမ်းတင်ထားတဲ့ resource configuration ပြောင်းလဲမှုတွေကို ပြန်ပြနိုင်တယ်။",
      ],
      [
        "An alarm shows a rise in application errors. Which conclusion follows from that alarm alone?",
        ["A specific IAM role changed a policy","The provider failed an audit","The observed metric met the alarm condition","A bucket contains personal data"],
        2,
        "Alarm က သတ်မှတ်ထားတဲ့ အခြေအနေဖြစ်လာကြောင်း ပြတယ်။ အကြောင်းရင်းကို log နဲ့ audit event တွေနဲ့ ဆက်စစ်ရတယ်။",
      ],
    ],
    source: "https://docs.aws.amazon.com/awscloudtrail/latest/userguide/logging-management-events-with-cloudtrail.html",
    sourceName: "CloudTrail management events",
    relatedLesson: 14,
  },
  {
    title: "Tracing a Request Through a VPC",
    domain: 3,
    lead: "ဖုန်းကနေ order တင်တဲ့ request တစ်ခုကို DNS ကစပြီး private database အထိ လိုက်ကြည့်ပါ။",
    sections: [
      [
        "Start outside the VPC",
        "Customer က shop ရဲ့ domain name ကို ထည့်လိုက်ရင် DNS က လိပ်စာရှာပေးတယ်။ Route 53 မှာ application load balancer ကို ညွှန်တဲ့ record ထားနိုင်တယ်။ Browser က အဲဒီ endpoint ကို ချိတ်ပြီး load balancer က healthy application target ဆီ request ပို့တယ်။ Product image ကို အနီးဆုံး edge မှာ cache ထားချင်တာက CloudFront ရဲ့ အလုပ်ဖြစ်ပြီး DNS resolution နဲ့ ကွာတယ်။",
      ],
      [
        "Draw the boundary",
        "VPC က Region ထဲက virtual network ဖြစ်ပြီး subnet တစ်ခုက AZ တစ်ခုထဲမှာ ရှိတယ်။ Internet-facing load balancer ကို public subnets မှာထားပြီး application ကို private subnets မှာထားနိုင်တယ်။ Public subnet ရဲ့ route table မှာ internet gateway ဆီ route ရှိတယ်။ Instance တစ်လုံးကို အပြင်ကနေ IPv4 နဲ့ တိုက်ရိုက်ရောက်ဖို့ public address နဲ့ traffic ခွင့်ပြုထားတဲ့ စည်းမျဉ်းတွေလည်း လိုတယ်။",
      ],
      [
        "Read the traffic rules",
        "Application ရဲ့ security group မှာ load balancer ရဲ့ security group ကနေ လာတဲ့ app port ကို ခွင့်ပြုပါ။ Database security group မှာ application ကလာတဲ့ database port ကိုပဲ ခွင့်ပြုနိုင်တယ်။ Security group က stateful ဖြစ်လို့ ခွင့်ပြုထားတဲ့ connection ရဲ့ reply ကို မှတ်မိတယ်။ Subnet နယ်နိမိတ်က network ACL က stateless ဖြစ်ပြီး return traffic ကိုပါ သီးခြားစဉ်းစားရတယ်။ NACL မှာ rule number ငယ်တာကို အရင်စစ်ပြီး ပထမဆုံးကိုက်တဲ့ allow သို့မဟုတ် deny ကို သုံးတယ်။",
      ],
      [
        "Change the destination",
        "Application က S3 object ကို ဖတ်ချင်ရင် same-Region S3 gateway endpoint နဲ့ private route သုံးနိုင်တယ်။ Public IPv4 update server ကို သွားဖို့တော့ public NAT gateway ဆီ route နဲ့ internet gateway လိုတယ်။ ကုမ္ပဏီရုံးက VPC ထဲ ဝင်ချင်တာဆိုရင် internet ပေါ် encrypted Site-to-Site VPN သို့မဟုတ် dedicated Direct Connect ကို လိုအပ်ချက်အလိုက် စဉ်းစားပါ။ Destination ပြောင်းရင် လမ်းကြောင်းလည်း ပြောင်းတယ်။",
      ],
    ],
    tip: "DNS၊ route၊ traffic permission နဲ့ target health ကို အစဉ်လိုက် ခွဲကြည့်ပါ။ တစ်ခုအလုပ်လုပ်တာနဲ့ ကျန်အဆင့်တွေ အောင်မြင်မယ်လို့ မယူဆပါနဲ့။",
    quiz: [
      [
        "Which inbound source best limits database access to the application tier in the same VPC?",
        ["All IPv4 addresses","The application instances’ security group","The public DNS domain name","All public subnets"],
        1,
        "Application tier ရဲ့ security group ကို source အဖြစ် သတ်မှတ်ပြီး database port ကိုသာ ဖွင့်နိုင်တယ်။",
      ],
      [
        "An inbound subnet ACL rule permits a connection. Why can its response still be dropped by that ACL?",
        ["ACLs resolve DNS first","ACLs apply only to public IPs","ACLs require TLS on all ports","The outbound rules are evaluated separately"],
        3,
        "NACL က stateless ဖြစ်လို့ ပြန်ထွက်တဲ့ traffic ကိုပါ rules နဲ့ စစ်တယ်။",
      ],
      [
        "Which TWO components match an encrypted office-to-VPC tunnel and private same-Region access from the VPC to S3?",
        ["Site-to-Site VPN","S3 gateway endpoint","Internet-facing load balancer","CloudFront distribution","Public NAT gateway"],
        [0,1],
        "ရုံးကလာတဲ့ encrypted tunnel အတွက် VPN၊ VPC က S3 ကို သွားတဲ့ private route အတွက် S3 gateway endpoint ကို သုံးတယ်။",
      ],
    ],
    source: "https://docs.aws.amazon.com/vpc/latest/userguide/infrastructure-security.html",
    sourceName: "Amazon VPC traffic controls",
    relatedLesson: 7,
  },
  {
    title: "Choosing a Database and Recovering Lost Data",
    domain: 3,
    lead: "Order တင်တာ၊ အစီရင်ခံစာဖတ်တာ၊ database ပျက်တာနဲ့ အချက်အလက်မှားဖျက်တာကို တစ်ခုချင်း ဖြေရှင်းကြည့်ပါ။",
    sections: [
      [
        "Model the access pattern",
        "Order တစ်ခုအောက်မှာ order lines အများကြီးရှိပြီး customer နဲ့လည်း ချိတ်ထားတယ်။ Join၊ transaction နဲ့ တစ်ပြိုင်တည်း မှန်ကန်စွာ update လုပ်ဖို့ လိုရင် RDS သို့မဟုတ် Aurora လို relational database ကို စဉ်းစားပါ။ Shopping cart ကို customer ID တစ်ခုနဲ့ အမြဲဖတ်ရေးမယ်ဆိုရင် DynamoDB ရဲ့ key-based access နဲ့ ကိုက်နိုင်တယ်။ ရွေးချယ်မှုကို data အရွယ်အစားတစ်ခုတည်းနဲ့ မဆုံးဖြတ်ပါနဲ့။",
      ],
      [
        "Read scale and failover solve different problems",
        "Report query များတာကြောင့် primary မှာ အလုပ်နှေးလာရင် read replica ဆီ report traffic ခွဲနိုင်တယ်။ Replication lag ရှိနိုင်လို့ ခုနကတင်ထားတဲ့ order ကို ချက်ချင်းတွေ့ဖို့ လိုတဲ့နေရာမှာ သတိထားပါ။ ပုံမှန် RDS Multi-AZ DB instance deployment မှာ synchronous standby က failover အတွက်ဖြစ်ပြီး read traffic မပေးဘူး။ Multi-AZ DB cluster ကတော့ reader instances ပါတဲ့ deployment ပုံစံဖြစ်လို့ မေးခွန်းမှာ deployment အမျိုးအစားကို ဖတ်ပါ။",
      ],
      [
        "Plan for the wrong write",
        "Database host ပျက်ရင် standby က ဆက်လည်ပတ်ဖို့ ကူညီပေးတယ်။ ဒါပေမယ့် မနက် ၁၀ နာရီမှာ မှားယွင်းတဲ့ DELETE က အောင်မြင်သွားရင် အဲဒီပြောင်းလဲမှုလည်း replica ဆီ ရောက်နိုင်တယ်။ Retention window အတွင်း automated backups နဲ့ point-in-time recovery ရှိရင် ၉:၅၉ အချိန်ကို ရွေးပြီး DB instance အသစ်အဖြစ် ပြန်တည်ဆောက်နိုင်တယ်။ Data ကိုစစ်ပြီးမှ application ကို ပြန်ချိတ်ပါ။",
      ],
      [
        "Read the recovery targets",
        "RPO က အချိန်နဲ့ဖော်ပြတဲ့ လက်ခံနိုင်သမျှ data ဆုံးရှုံးမှု၊ RTO က ဝန်ဆောင်မှုပြန်ရဖို့ လက်ခံနိုင်သမျှ ကြာချိန်ပါ။ Backup ကို ညတိုင်းပဲ ယူထားပြီး အခြား recovery mechanism မရှိရင် မနေ့ညနောက်ပိုင်း data ပျောက်နိုင်တယ်။ Restore စမ်းဖူးမှ backup ရှိတာအပြင် လုပ်ငန်းသတ်မှတ်ထားတဲ့ RTO ကို ပြည့်မီမမီ သိနိုင်မယ်။",
      ],
    ],
    tip: "မေးခွန်းထဲက ပျက်ကွက်မှုကို အရင်ဖော်ထုတ်ပါ။ Host ပျက်တာ၊ query များတာနဲ့ အရင် data ပြန်ယူရတာအတွက် ဖြေရှင်းပုံ မတူပါ။",
    quiz: [
      [
        "A valid but mistaken update is replicated to the standby. Which action can recover the earlier values?",
        ["Wait for failover","Add a read replica after the update","Restore to a point before the update within the retention window","Increase the instance size"],
        2,
        "အမှားကို standby ဆီပါ ကူးပြီးဖြစ်လို့ မမှားခင်အချိန်ကို restore လုပ်ရတယ်။",
      ],
      [
        "A company can lose up to 10 minutes of transactions and must reopen in two hours. What is its RPO?",
        ["Two hours","Ten minutes","The combined time","The time since its last drill"],
        1,
        "Data ဆုံးရှုံးမှုအတွက် ခံနိုင်တဲ့အချိန်က RPO၊ ပြန်ဖွင့်ဖို့ နှစ်နာရီက RTO ပါ။",
      ],
      [
        "Reports can tolerate slightly old data. Which option reduces query load on the RDS primary?",
        ["Run the reports against a read replica","Read from the standby of a Multi-AZ DB instance deployment","Shorten the backup retention period","Add a larger backup vault"],
        0,
        "Read replica ကို query လုပ်နိုင်ပြီး lag အနည်းငယ်ကို report က လက်ခံနိုင်တယ်။",
      ],
    ],
    source: "https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/Concepts.MultiAZ.html",
    sourceName: "Amazon RDS Multi-AZ deployments",
    relatedLesson: 6,
  },
  {
    title: "Designing an S3 Retention and Archive Policy",
    domain: 3,
    lead: "ဓာတ်ပုံနဲ့ နှစ်ချုပ်မှတ်တမ်းတွေကို သိမ်းတဲ့အခါ access frequency၊ ပြန်ယူချိန်နဲ့ မတော်တဆ ဖျက်မိမှုကို တွဲစဉ်းစားပါ။",
    sections: [
      [
        "Ask how the object is used",
        "သတင်းစာရဲ့ ဒီနေ့မျက်နှာဖုံးကို လူအများကြည့်မယ်။ နေ့စဉ် access များတဲ့ object အတွက် S3 Standard က အစပြုရွေးချယ်စရာပါ။ လွန်ခဲ့တဲ့လက ဓာတ်ပုံကို ဖတ်ခဲပေမယ့် စာဖတ်သူက ချက်ချင်းမြင်ရမယ်ဆိုရင် Standard-IA လို milliseconds နဲ့ ဖတ်နိုင်တဲ့ class ကို စဉ်းစားပါ။ Storage စျေးသက်သာပေမယ့် retrieval fee ရှိနိုင်လို့ တကယ်ဖတ်တဲ့ ပမာဏနဲ့ တွက်ရတယ်။",
      ],
      [
        "Make availability a condition",
        "ဓာတ်ပုံမူရင်းကို ပြန်ရိုက်လို့မရဘူး။ One Zone-IA က AZ တစ်ခုထဲမှာ သိမ်းတာကြောင့် AZ တစ်ခုလုံး ဆုံးရှုံးမှုကို ခံနိုင်ရမယ့် တစ်ခုတည်းသော copy အတွက် မသင့်တော်ဘူး။ မူရင်းတခြားမှာရှိပြီး ပြန်တည်ဆောက်နိုင်တဲ့ thumbnail အတွက်တော့ သင့်တော်နိုင်တယ်။ Access pattern ကြိုမသိတဲ့ collection အတွက် Intelligent-Tiering က ပစ္စည်းတစ်ခုချင်းစီရဲ့ အသုံးပြုမှုကိုလိုက်ပြီး tier ရွေးပေးနိုင်တယ်။",
      ],
      [
        "Set the retrieval deadline",
        "Archive လို့ခေါ်တိုင်း စောင့်ရချိန် မတူပါ။ Glacier Instant Retrieval က rarely accessed data ကို ချက်ချင်းဖတ်နိုင်စေတယ်။ Glacier Flexible Retrieval နဲ့ Deep Archive မှာ ပုံမှန် object read မလုပ်ခင် restore လုပ်ဖို့ လိုတယ်။ နှစ်ချုပ်ဖိုင်ကို နောက်ရက်မှ ပြန်ပေးလို့ရတဲ့အခါ Deep Archive ကို စဉ်းစားနိုင်ပေမယ့် ပြန်ယူမယ့် နည်းလမ်းနဲ့ deadline ကို အရင်ကိုက်ညီအောင် စစ်ပါ။",
      ],
      [
        "Handle age and accidental changes separately",
        "Lifecycle transition က object အသက်အရွယ် စတဲ့အခြေအနေအတိုင်း storage class ပြောင်းပေးတယ်။ Expiration က သက်တမ်းကုန်ရင် ဖယ်ရှားဖို့ဖြစ်တယ်။ Versioning ဖွင့်ထားရင် အမည်တူ file အသစ်နဲ့ overwrite လုပ်မိလည်း အရင် version ကို ပြန်ယူနိုင်တယ်။ Version အဟောင်းတွေအတွက်လည်း စရိတ်ရှိလို့ noncurrent version retention ကို သီးခြားစဉ်းစားပါ။ သတ်မှတ်ကာလအတွင်း version ဖျက်လို့မရအောင် ထိန်းရမယ်ဆိုရင် S3 Object Lock ကို လေ့လာပါ။",
      ],
    ],
    tip: "Storage class မရွေးခင် ‘ဘယ်နှကြိမ်ဖတ်မလဲ၊ ဘယ်လောက်စောင့်နိုင်လဲ၊ တစ်ခုတည်းသော copy လား’ ဆိုတဲ့ မေးခွန်းသုံးခု ဖြေပါ။",
    quiz: [
      [
        "A rarely read record must open immediately and the team specifically needs a Glacier storage class. Which class fits?",
        ["Glacier Deep Archive","Glacier Flexible Retrieval","Glacier Instant Retrieval","S3 One Zone-IA"],
        2,
        "Glacier Instant Retrieval မှာ ကြိုတင် restore မလိုဘဲ ချက်ချင်းဖတ်နိုင်တယ်။",
      ],
      [
        "An editor overwrites an object with a damaged file. Which previously enabled feature can preserve the original under the same key?",
        ["S3 Versioning","S3 Transfer Acceleration","Bucket tagging","An S3 gateway endpoint"],
        0,
        "Versioning ဖွင့်ထားရင် overwrite လုပ်တဲ့အခါ အရင် object version ကျန်နိုင်တယ်။",
      ],
      [
        "Which object is the best candidate for One Zone-IA if cost is a priority?",
        ["The sole copy of a signed contract requiring AZ resilience","An active database disk","A frequently viewed homepage","An infrequently used thumbnail that can be regenerated"],
        3,
        "တစ်ခုတည်းသော AZ ဆုံးရှုံးရင်တောင် thumbnail ကို မူရင်းကနေ ပြန်လုပ်နိုင်တယ်။",
      ],
    ],
    source: "https://docs.aws.amazon.com/AmazonS3/latest/userguide/storage-class-intro.html",
    sourceName: "Amazon S3 storage class comparison",
    relatedLesson: 5,
  },
  {
    title: "From Checkout to Shipment with Queues and Events",
    domain: 3,
    lead: "Order တစ်ခုကို ငွေလက်ခံ၊ ပစ္စည်းထုပ်ပိုး၊ အသိပေးစာပို့တဲ့ အဆင့်တွေမှာ SQS၊ SNS၊ EventBridge နဲ့ Step Functions ကို သီးခြားအသုံးချပါ။",
    sections: [
      [
        "Buffer work that can wait",
        "Flash sale မှာ တစ်မိနစ်အတွင်း order ၆၀၀ ဝင်လာပြီး packing worker က တစ်မိနစ် ၂၀၀ ပဲ လုပ်နိုင်တယ်။ Order တင်တဲ့ request ထဲမှာ packing ပြီးတဲ့အထိ စောင့်ခိုင်းရင် customer စောင့်ရမယ်။ SQS queue ထဲမှာ job ထားပြီး worker က အသင့်ရှိချိန်မှာ ယူနိုင်တယ်။ Queue က အလုပ်ကို သိမ်းစောင့်ပေးတာဖြစ်ပြီး worker ရဲ့ လုပ်နိုင်နှုန်းကို တိုးပေးတာတော့ မဟုတ်ပါ။",
      ],
      [
        "Handle a worker stopping midway",
        "Worker က message ကို ယူပြီးလုပ်နေချိန်မှာ visibility timeout ကြောင့် အခြား worker တွေက ခဏမမြင်ရဘူး။ ပြီးသွားရင် message ကို ဖျက်ရတယ်။ မဖျက်ခင် worker ရပ်သွားရင် message ပြန်ပေါ်လာနိုင်တယ်။ Standard queue မှာ duplicate delivery ဖြစ်နိုင်လို့ order ID နဲ့ စစ်ပြီး ကုန်ပစ္စည်းတစ်ထုပ်ကို နှစ်ခါ မပို့မိအောင် ပြုလုပ်ပါ။ အကြိမ်ကြိမ် မအောင်မြင်တဲ့ message တွေကို စစ်ဖို့ dead-letter queue သတ်မှတ်နိုင်တယ်။",
      ],
      [
        "Deliver a copy to each team",
        "Packing နဲ့ email team နှစ်ဖွဲ့လုံး order တိုင်းကို ရဖို့လိုရင် queue တစ်ခုကို worker နှစ်ဖွဲ့ ယူဖတ်စေတာနဲ့ မလုံလောက်ဘူး။ SNS topic ကို publish လုပ်ပြီး အဖွဲ့တစ်ဖွဲ့စီအတွက် SQS queue တစ်ခုစီ subscribe လုပ်ထားနိုင်တယ်။ Email worker ခဏရပ်ထားချိန်မှာလည်း သူ့ queue ထဲက messages ကို နောက်မှ လုပ်နိုင်ပြီး packing ကို ဆက်လုပ်နိုင်တယ်။",
      ],
      [
        "Choose routing or orchestration",
        "OrderCreated event ထဲက country နဲ့ order value ကို ကြည့်ပြီး သက်ဆိုင်တဲ့ processing target ဆီ ပို့ချင်ရင် EventBridge rule နဲ့ event pattern သုံးပါ။ Payment အောင်မှ stock reserve လုပ်၊ မအောင်ရင် retry လုပ်၊ သတ်မှတ်ချက်အရ refund လုပ်ဆိုတဲ့ အဆင့်စဉ်တစ်ခုလုံးကို စီမံချင်ရင် Step Functions workflow နဲ့ state တွေ ချိတ်ဆက်နိုင်တယ်။ Routing က ဘယ်ဆီပို့မလဲ၊ orchestration က နောက်ဘာလုပ်မလဲဆိုတာ ဖြေရှင်းပေးတယ်။",
      ],
    ],
    tip: "Worker တစ်ခုအတွက် အလုပ်တစ်ခုလား၊ အဖွဲ့တိုင်း copy လိုသလား၊ rule နဲ့ရွေးပို့မလား၊ အဆင့်လိုက်ထိန်းမလား ဆိုတာ ခွဲပါ။",
    quiz: [
      [
        "Two services each need every order and must process their backlogs independently. Which design fits?",
        ["Two consumers competing for one SQS queue","One SNS topic with a separate SQS subscription for each service","One shared EC2 disk","One CloudWatch alarm"],
        1,
        "SNS က copy ဖြန့်ပေးပြီး သီးခြား queues က အဖွဲ့တစ်ခုစီရဲ့ backlog ကို ထိန်းပေးတယ်။",
      ],
      [
        "A worker processed a shipment but stopped before deleting the SQS message. What should the application be prepared for?",
        ["Permanent removal at first read","Automatic cancellation of the shipment","Another delivery of the message","Conversion of the message into an SNS topic"],
        2,
        "Message ပြန်ပေါ်လာနိုင်လို့ order ID စစ်ပြီး ထပ်လုပ်လည်း ရလဒ်တစ်ကြိမ်ပဲ ဖြစ်အောင် စီမံပါ။",
      ],
      [
        "An order must move through approval, payment and fulfillment, with retries and branching. Which service coordinates these states?",
        ["AWS Step Functions","Amazon SNS","Amazon Route 53","Amazon ECR"],
        0,
        "အဆင့်စဉ်နဲ့ လမ်းခွဲကို ထိန်းချင်တာက state machine အတွက် သင့်တော်တယ်။",
      ],
    ],
    source: "https://docs.aws.amazon.com/AWSSimpleQueueService/latest/SQSDeveloperGuide/standard-queues-at-least-once-delivery.html",
    sourceName: "Delivery behavior of SQS standard queues",
    relatedLesson: 16,
  },
  {
    title: "Reading an AWS Bill and Choosing a Commitment",
    domain: 4,
    lead: "အမြဲလည်တဲ့ app၊ တစ်ခါတစ်ရံ လုပ်တဲ့ batch job နဲ့ သတ်မှတ် AZ မှာ စက်မဖြစ်မနေလိုတဲ့ လုပ်ငန်းအတွက် ဝယ်ယူပုံ တွက်ကြည့်ပါ။",
    sections: [
      [
        "Measure the baseline before committing",
        "သုံးစွဲမှုက နေ့ခင်းမှာ မြင့်ပြီး ညမှာ လျော့နိုင်တယ်။ တစ်နေ့မှာ ၂၄ နာရီပတ်လုံး instance ၄ လုံးသုံးပြီး နေ့လယ် ၄ နာရီသာ နောက်ထပ် ၆ လုံးလိုတယ်ဆိုပါစို့။ အမြင့်ဆုံး ၁၀ လုံးကို တစ်နေ့လုံးလည်တယ်လို့ တွက်မိရင် လိုအပ်တာထက် ပိုကတိပေးမိနိုင်တယ်။ အရင်ဆုံး idle resource ဖယ်၊ size ပြန်ညှိပြီး ကျန်နေတဲ့ တည်ငြိမ်တဲ့ အသုံးပြုမှုကို အခြေခံပါ။",
      ],
      [
        "Decide what the purchase must deliver",
        "On-Demand က အချိန်ရှည်ကတိမလိုဘဲ လိုချိန်သုံးနိုင်တယ်။ Restart လုပ်လို့ရတဲ့ batch အတွက် Spot ကို ရွေးနိုင်တယ်။ Compute Savings Plans က eligible compute အတွက် တစ်နာရီသုံးစွဲငွေ ကတိပေးပြီး discount ရတာပါ။ Region အတွင်း matching EC2 usage အတွက် regional RI က billing discount ပေးတယ်။ သတ်မှတ် AZ မှာ matching capacity ကိုပါ ထားချင်ရင် zonal RI၊ ရေရှည် discount ကတိမလိုဘဲ capacity ပဲ လိုရင် On-Demand Capacity Reservation ကို စဉ်းစားပါ။",
      ],
      [
        "Follow the money across accounts",
        "AWS Organizations ထဲက account တွေမှာ အသုံးပြုမှုကို account အလိုက် ခွဲကြည့်နိုင်ပြီး consolidated billing နဲ့ ငွေတောင်းခံမှု စုပေါင်းတယ်။ သတ်မှတ်ချက်နဲ့ sharing preferences ကိုက်ရင် account တစ်ခုက ဝယ်ထားတဲ့ RI discount ကို အခြား account ရဲ့ matching usage မှာ သုံးနိုင်တယ်။ Discount မျှဝေခြင်းနဲ့ အခြား account ရဲ့ EC2 instance ကို စီမံခွင့်ရခြင်းက သီးခြားအရေးကိစ္စတွေပါ။",
      ],
      [
        "Investigate a larger bill",
        "Storage GB တူပေမယ့် bill တက်လာရင် request အရေအတွက်၊ retrieval နဲ့ transfer ကို စစ်ပါ။ Cross-Region နဲ့ internet သို့ပို့တဲ့ traffic အတွက် စရိတ်က service နဲ့ လမ်းကြောင်းအလိုက် ကွာနိုင်တယ်။ Cost Explorer မှာ service၊ usage type နဲ့ linked account အလိုက် ခွဲကြည့်ပါ။ ဥပမာ ၁၀၀ GB စီကို သင်ခန်းစာနှုန်း ၀.၀၅ နဲ့ တွက်ရင် ၅ ဖြစ်တယ်။ GB ဘယ်လောက်ပြောင်းလဲသလဲကို သိမှ တိုးလာတဲ့ စရိတ်ကို ရှင်းပြနိုင်မယ်။",
      ],
    ],
    tip: "စျေးလျှော့ဖို့၊ capacity ရဖို့နဲ့ ကုန်ကျစရိတ် ဘယ်ကလာသလဲ စစ်ဖို့ လိုအပ်ချက်သုံးမျိုးကို ခွဲထားပါ။",
    quiz: [
      [
        "Four instances run all day and six extra instances run four hours. How many daily instance-hours do the six extra instances consume?",
        ["6","24","96","144"],
        1,
        "အပို ၆ လုံး × ၄ နာရီ = ၂၄ instance-hours ဖြစ်တယ်။ တစ်နေ့လုံး လည်တဲ့ baseline နဲ့ ခွဲတွက်ရတယ်။",
      ],
      [
        "An enterprise needs an EC2 reservation with both a billing discount and matching capacity in a specific AZ. Which option fits?",
        ["Regional RI","Compute Savings Plan","Zonal RI","Spot Instance"],
        2,
        "Zonal RI က သတ်မှတ် AZ အတွက် matching capacity နဲ့ RI discount ကို တွဲပေးတယ်။",
      ],
      [
        "A linked account receives a shared RI discount. What does that establish?",
        ["Its eligible matching usage received a billing benefit","It can sign in to the purchasing account","All future EC2 usage is free","Its data now resides in the purchasing account"],
        0,
        "Discount သုံးခွင့်ရတာက billing အကျိုးခံစားခွင့်ပါ။ Admin permission နဲ့ data location ကို မပြောင်းပေးပါ။",
      ],
    ],
    source: "https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/reserved-instances-scope.html",
    sourceName: "EC2 regional and zonal Reserved Instances",
    relatedLesson: 9,
  },
  {
    title: "From Raw Records to Analytics and AI",
    domain: 3,
    lead: "ဆိုင်ခွဲတွေက ဝင်လာတဲ့ receipt နဲ့ အရောင်းဒေတာကို report နဲ့ ခန့်မှန်းချက်အဖြစ် ဘယ်လို ပြောင်းမလဲ လေ့လာပါ။",
    sections: [
      [
        "Decide what the question asks",
        "ငွေရှင်းကောင်တာမှာ order အသစ်ကို ချက်ချင်းမှတ်ရတာက transaction ဖြစ်တယ်။ ‘ပြီးခဲ့တဲ့နှစ် ဆိုင်ခွဲအလိုက် ဘာအရောင်းကောင်းလဲ’ ဆိုတာက analytics ပါ။ Production order database ကို report တိုင်းက တိုက်ရိုက် query လုပ်ရင် checkout နဲ့ resource ပြိုင်သုံးရနိုင်တယ်။ သုံးသပ်မယ့် dataset ကို သီးခြားထားခြင်းဖြင့် query နဲ့ transaction ရဲ့ မတူတဲ့ ပန်းတိုင်တွေကို ထိန်းနိုင်တယ်။",
      ],
      [
        "Collect, describe and transform",
        "အရောင်းမှတ်တမ်း ဆက်တိုက်ဝင်လာရင် Kinesis Data Streams က consumers ဖတ်ယူနိုင်တဲ့ stream တစ်ခု ပေးတယ်။ သိမ်းထားပြီးသား raw files တွေက S3 ထဲမှာ ရှိနိုင်တယ်။ Glue Data Catalog က ဖိုင်ကိုယ်တိုင်ကို သိမ်းတာမဟုတ်ဘဲ ဘယ်နေရာမှာ ဘယ်ပုံစံနဲ့ ရှိတယ်ဆိုတာ မှတ်ထားတယ်။ Glue ETL job ကတော့ date format ညှိခြင်း၊ ဖိုင်ပုံစံ ပြောင်းခြင်းလို data ပြင်ဆင်မှုကို လုပ်ပေးတယ်။",
      ],
      [
        "Choose a query engine and a reader",
        "တစ်ပတ်တစ်ကြိမ် S3 logs ပေါ် SQL မေးချင်ရင် Athena ကို သုံးနိုင်တယ်။ Department အများရဲ့ structured data ကို စုစည်းပြီး ရှုပ်ထွေးတဲ့ report တွေကို data warehouse ပေါ်မှာ အမြဲလုပ်ချင်ရင် Redshift ကို စဉ်းစားပါ။ Manager ရဲ့ လိုအပ်ချက်က SQL ရေးဖို့ထက် နေ့စဉ် metric ကို လိုသလို filter လုပ်ကြည့်ဖို့ဖြစ်ရင် dashboard ကို BI tool နဲ့ ဖန်တီးပေးရမယ်။",
      ],
      [
        "Choose extraction, prediction or generation",
        "Scan ဖတ်ထားတဲ့ invoice ပေါ်က စာ၊ table နဲ့ form fields ထုတ်ဖို့ Textract သုံးနိုင်တယ်။ ဖောက်သည် review စာသားရဲ့ sentiment ကို ခွဲဖို့ Comprehend သုံးနိုင်တယ်။ အရင်အရောင်းဒေတာနဲ့ ကိုယ်ပိုင် forecast model ကို လေ့ကျင့်ပြီး deploy လုပ်ချင်ရင် SageMaker AI၊ managed foundation model ကို application က ခေါ်ပြီး summary ရေးခိုင်းချင်ရင် Amazon Bedrock ကို စဉ်းစားပါ။ မေးခွန်းထဲက input နဲ့ လိုချင်တဲ့ output ကို တစ်ကြောင်းစီ ရေးကြည့်ပါ။",
      ],
    ],
    tip: "Ingest၊ catalog၊ transform၊ query၊ visualize နဲ့ predict အဆင့်တွေထဲက ဘယ်အလုပ်ကို မေးနေလဲဆိုတာ ဖော်ထုတ်ပါ။",
    quiz: [
      [
        "A team needs a shared inventory of table schemas and S3 data locations. Which component should it use?",
        ["AWS Glue Data Catalog","Amazon Kinesis Data Streams","Amazon Comprehend","An S3 Lifecycle rule"],
        0,
        "Catalog က metadata သိမ်းတယ်။ File contents ကို ပြောင်းဖို့ဆိုရင် ETL job လိုတယ်။",
      ],
      [
        "A retailer wants fields and tables from scanned invoices before loading them into analytics. Which service is the closest fit?",
        ["Amazon Polly","Amazon Textract","Amazon Lex","Amazon Translate"],
        1,
        "Input က scan document ဖြစ်ပြီး output က structured fields နဲ့ table ဖြစ်လို့ Textract ကို ရွေးတယ်။",
      ],
      [
        "Which TWO tasks correspond to querying data already in S3 and training a custom predictive model?",
        ["Use Amazon Athena for SQL","Use AWS Artifact for SQL","Use Amazon Polly for model training","Use Amazon SageMaker AI for model training","Use Amazon Kinesis Data Streams for SQL warehousing"],
        [0,3],
        "Athena က S3 data ကို SQL နဲ့မေးတယ်။ ကိုယ်ပိုင် model train နဲ့ deploy လုပ်ဖို့ SageMaker AI ကို သုံးနိုင်တယ်။",
      ],
    ],
    source: "https://docs.aws.amazon.com/aws-certification/latest/cloud-practitioner-02/cloud-practitioner-02-domain3.html",
    sourceName: "AWS technology and services exam objectives",
    relatedLesson: 17,
  },
];
