import { StaticImageData } from "next/image";
import { ChildLearningPath, LessonItem } from "@/types/dashboard";
import familyCoverImg from "@assets/storybooks/body-yours.jpg";
import girlsCourageCoverImg from "@assets/storybooks/abebech-bajaj.jpg";
import sunriseSolidarityCoverImg from "@assets/storybooks/fana-doves.jpg";
import abulaWiseCoverImg from "@assets/storybooks/abula-wise.jpg";
import selamDawitCoverImg from "@assets/storybooks/selam-dawit.jpg";
import brightPathsCoverImg from "@assets/storybooks/bright-paths.jpg";

export type StorybookSection = "shared" | ChildLearningPath;

export interface StorybookPage {
  pageNumber: number;
  chapterTitle: string;
  paragraphs: string[];
  keyLesson: string;
  illustrationType: LessonItem["illustrationType"];
}

export interface ChildStorybook {
  id: string;
  title: string;
  subtitle: string;
  section: StorybookSection;
  ageRange: string;
  readingMinutes: number;
  coverTone: "plum" | "teal" | "coral";
  coverImage: StaticImageData;
  sourceCredit: string;
  description: string;
  trustedAdultPrompt: string;
  pages: StorybookPage[];
}

export const CHILD_STORYBOOKS: ChildStorybook[] = [
  {
    id: "book-your-body-is-yours",
    title: "Your Body Is Yours",
    subtitle: "Body Autonomy, Safe Touch & Saying No",
    section: "shared",
    ageRange: "Ages 8–10",
    readingMinutes: 6,
    coverTone: "plum",
    coverImage: familyCoverImg,
    sourceCredit:
      "Inspired by StoryWeaver / Pratham Books (CC-BY 4.0) & UNICEF 'Boss of My Body'",
    description:
      "A full illustrated story following 9-year-old Rahel and her little brother Samuel as they learn about body boundaries, safe vs. unsafe touch, and their right to speak up.",
    trustedAdultPrompt:
      "Sit with a parent, aunt, or teacher and name 3 trusted adults in your Safety Circle whom you can tell anything—no matter what.",
    pages: [
      {
        pageNumber: 1,
        chapterTitle: "Chapter 1: Morning Under the Jacaranda Tree",
        paragraphs: [
          "On Saturday morning, sunlight poured through the tall jacaranda tree in the courtyard. Nine-year-old Rahel sat on a woven mat, braiding bright yarn into her doll's hair while her seven-year-old brother Samuel kicked a rolled-up cloth ball across the yard.",
          "Their mother stepped onto the veranda carrying two warm cups of milk and roasted barley. She sat beside them and smiled. 'Before you run off to Auntie Selam's house,' she said gently, 'let us play our Body Boss reminder game.'",
          "Samuel giggled. 'I am the boss of my feet when I score goals!' he cheered, hopping on one leg.",
          "'Yes!' Mother laughed. 'And you are the boss of your whole body—from the crown of your head to the soles of your feet. Your body belongs only to you. Nobody has the right to touch you in a way that hurts, scares, or confuses you.'",
        ],
        keyLesson: "Your whole body belongs to you, and you are the boss of your personal space.",
        illustrationType: "boundaries",
      },
      {
        pageNumber: 2,
        chapterTitle: "Chapter 2: Safe Touch, Helpful Touch, Unsafe Touch",
        paragraphs: [
          "Rahel tilted her head. 'Mama, what about when Dr. Abebe checked my ears last month when I had a fever?'",
          "'That is a helpful health touch,' Mother explained, drawing three circles on a notepad. 'When a doctor or nurse checks you, I or your father stay right beside you, and they explain what they are doing first.'",
          "She pointed to the second circle. 'A safe touch makes you feel cared for and respected—like a high-five from your friend Mekdes, a pat on the back from your teacher, or a hug you actually want from family.'",
          "'And the third circle?' Samuel asked softly. Mother's voice stayed calm and steady. 'An unsafe touch is any touch that hurts, makes your tummy feel tight or scared, or touches your private parts—the parts covered by your underwear—or asks you to touch someone else's private parts.'",
        ],
        keyLesson: "Safe touches feel kind and respectful. Private parts are private—no tricks, no games.",
        illustrationType: "consent",
      },
      {
        pageNumber: 3,
        chapterTitle: "Chapter 3: The Uncomfortable Squeeze",
        paragraphs: [
          "Later that afternoon, neighbors gathered at Auntie Selam's house for coffee. Everyone talked and laughed around the jebena. An older acquaintance of the family walked into the hall and pulled Rahel tightly onto his lap, even though she tried to step back.",
          "Rahel felt her chest tighten and her tummy flutter like trapped moths. She did not like how tightly he held her waist, and she felt shy because other adults were chatting nearby.",
          "Then she remembered her mother's morning words: 'Even if someone is older or someone your family knows, politeness never comes before your safety. Listen to your warning bell.'",
          "Rahel pushed her hands firmly against his arms, slid off his lap, and said loudly enough for her aunt to hear, 'No, thank you. I want to sit with my auntie.'",
        ],
        keyLesson: "Your feelings are a smart warning bell. You may say 'No' even to someone older or familiar.",
        illustrationType: "story",
      },
      {
        pageNumber: 4,
        chapterTitle: "Chapter 4: Three Brave Steps",
        paragraphs: [
          "Auntie Selam turned immediately when she heard Rahel's clear voice. She welcomed Rahel onto the bench beside her and wrapped a protective arm around her shoulder.",
          "When the visitors left, Auntie Selam knelt down to eye level. 'Rahel, I am so proud of you,' she said. 'You used your Three Brave Steps without waiting.'",
          "'What were the three steps again?' Samuel asked, listening closely.",
          "'One: Say NO in a strong, clear voice,' Rahel counted on her fingers. 'Two: MOVE away right away to where safe adults are. Three: TELL a trusted grown-up everything that happened—even if someone tells you not to say a word.'",
        ],
        keyLesson: "Say NO clearly, MOVE to a safe place, and TELL a trusted grown-up right away.",
        illustrationType: "support",
      },
      {
        pageNumber: 5,
        chapterTitle: "Chapter 5: No Secrets About Touch",
        paragraphs: [
          "That evening, Mother listened carefully as Auntie Selam and Rahel shared what happened. Mother did not get angry at Rahel—not even a little bit. Instead, she thanked Rahel for trusting her.",
          "'Remember this forever, both of you,' Mother said, holding both children close. 'If anyone ever breaks a body safety rule, it is never, ever the child's fault. Not even if they gave you sweets, threatened you, or called it a game.'",
          "'And if the first adult you tell is busy or does not understand?' Rahel asked.",
          "'Then you tell a second trusted adult, and a third—your father, your teacher, your school counselor, or call 936—until someone listens and helps keep you safe.'",
        ],
        keyLesson: "Breaking a safety rule is never a child's fault. Keep telling until a safe adult helps.",
        illustrationType: "rights",
      },
      {
        pageNumber: 6,
        chapterTitle: "Chapter 6: Your Safety Circle",
        paragraphs: [
          "Before bedtime, Rahel and Samuel drew a big colorful circle in their notebook. Inside the circle, they wrote the names of five trusted people: Mother, Father, Auntie Selam, Teacher Tigist, and the School Counselor.",
          "Rahel also wrote the toll-free Ethiopian Child Helpline number—936—at the top of the page, just as her school club taught her.",
          "'Now we know,' Samuel yawned happily, tucking the notebook beside his pillow. 'My body is mine, and yours is yours!'",
          "Rahel smiled and turned off the lamp, feeling strong, safe, and heard.",
        ],
        keyLesson: "Keep your 5-person Safety Circle in mind and remember toll-free helpline 936.",
        illustrationType: "peer",
      },
    ],
  },
  {
    id: "book-abebech-bajaj",
    title: "Abebech, the Brave Driver",
    subtitle: "Girls' Courage, Equality & Breaking Unfair Limits",
    section: "girls",
    ageRange: "Ages 8–10",
    readingMinutes: 6,
    coverTone: "plum",
    coverImage: girlsCourageCoverImg,
    sourceCredit:
      "Adapted from African Storybook (CC-BY 4.0) • Originally by Dawit Girma & Yirgalem Birhanu, Ethiopia",
    description:
      "An inspiring Ethiopian story about Abebech, who refuses to accept unfair rules saying girls cannot succeed, and proves that girls can learn, lead, and achieve any dream.",
    trustedAdultPrompt:
      "Talk with your family or teacher: What big goal do you want to work toward, and who supports your right to keep learning?",
    pages: [
      {
        pageNumber: 1,
        chapterTitle: "Chapter 1: Blue Wheels in Town",
        paragraphs: [
          "Every morning in a lively Ethiopian town, bright blue three-wheeled bajajs hummed past market stalls, schools, and bakeries, carrying students, teachers, and baskets of fresh vegetables.",
          "Ten-year-old Abebech loved watching the engines, handlebars, and smooth turns. Whenever a bajaj stopped near her family's shop, she asked polite questions about how the gears worked and memorized every street name in town.",
          "Around her, people often said, 'Driving and mechanics are men's work. Girls belong only in the kitchen or quiet corners.'",
          "Abebech frowned whenever she heard those words. She looked at her own strong hands and bright mind and whispered to herself, 'Why should anyone tell a girl what she is allowed to dream?'",
        ],
        keyLesson: "Girls and boys have equal minds and equal rights to dream big and learn new skills.",
        illustrationType: "rights",
      },
      {
        pageNumber: 2,
        chapterTitle: "Chapter 2: 'What Will People Say?'",
        paragraphs: [
          "As Abebech grew older, her dream stayed strong. One evening over dinner, she looked her parents in the eye and asked respectfully if she could enroll in technical and driving classes after finishing her school exams.",
          "Her father set down his spoon, surprised. Her mother sighed softly. 'Abebech, my daughter, driving in town is a male-dominated job. What will neighbors say if they see you?'",
          "Many girls might have lowered their heads and given up. Abebech stayed calm and respectful, yet her voice did not shake.",
          "'Mama and Papa,' she said clearly, 'I have the same ability to learn safely and work honestly as anyone else. Neighbors' teasing cannot build my future—knowledge and hard work will.'",
        ],
        keyLesson: "Speak respectfully and firmly when unfair traditions try to shrink your dreams.",
        illustrationType: "consent",
      },
      {
        pageNumber: 3,
        chapterTitle: "Chapter 3: Standing Strong Against Teasing",
        paragraphs: [
          "Impressed by her determination, Abebech's parents agreed to support her training while she kept up with her studies. On her first week at the training yard, a few older boys laughed from the fence.",
          "'Look! Why is a girl holding a wrench?' one boy jeered, trying to make her embarrassed.",
          "Abebech felt heat rise in her cheeks, but she took a steady breath. She knew teasing was a trick to push girls out of public spaces. Instead of arguing, she turned back to her instructor, listened carefully, and practiced every safety check twice.",
          "Inside, she remembered her school safety rule: nobody has the right to bully, touch, or block a girl from learning or walking safely in her town.",
        ],
        keyLesson: "Bullying and mockery are never okay—stay focused and ask allies to stand with you.",
        illustrationType: "boundaries",
      },
      {
        pageNumber: 4,
        chapterTitle: "Chapter 4: Earning Respect on Every Street",
        paragraphs: [
          "Month after month, Abebech passed every written test and road exam with top scores. When she finally earned her badge and drove her clean blue bajaj onto the main road, the town noticed right away.",
          "Unlike reckless drivers who sped past crosswalks, Abebech slowed down for schoolchildren, waited patiently for elders, and kept her bajaj neat and welcoming.",
          "Soon, mothers and schoolgirls lined up specifically to ride with Abebech because they knew they were safe, respected, and never harassed in her vehicle.",
          "Even the boy who had once teased her from the fence smiled sheepishly one rainy morning and asked if she had room for his grandmother.",
        ],
        keyLesson: "Respect and safety make every street and community stronger for girls and women.",
        illustrationType: "peer",
      },
      {
        pageNumber: 5,
        chapterTitle: "Chapter 5: Helping Others Stay Safe",
        paragraphs: [
          "One afternoon near the secondary school, Abebech noticed a younger girl crying by the roadside while an older stranger tried to pull her schoolbag and pressure her to get into an unmarked car.",
          "Abebech stopped her bajaj immediately beside the bright pharmacy, turned on her hazard lights, and called out firmly so shopkeepers looked over. 'Leave her alone! Are you okay, little sister?'",
          "Seeing adults watching, the stranger hurried away. Abebech stayed right beside the girl in front of the pharmacy owner until the girl's teacher and mother arrived.",
          "'Always stay near bright shops and trusted helpers,' Abebech told the girl gently. 'Your voice and your safety matter more than anything.'",
        ],
        keyLesson: "Safe communities look out for one another—run toward bright shops and trusted adults.",
        illustrationType: "support",
      },
      {
        pageNumber: 6,
        chapterTitle: "Chapter 6: Inspiring Younger Sisters",
        paragraphs: [
          "By the end of the year, Abebech was invited back to her old primary school to speak to the Grade 3 and Grade 4 students. Little girls sat in the front row with wide, shining eyes.",
          "'Whether you want to become an engineer, a doctor, a teacher, or a driver,' Abebech smiled, 'stay in school, protect your boundaries, and never believe anyone who tells you girls are worth less.'",
          "The classroom erupted in cheers. Outside, the blue bajaj waited proudly in the sun—proof that when a girl knows her rights, no road is closed to her.",
        ],
        keyLesson: "Stay in school, know your rights, and never let unfair limits stop your future.",
        illustrationType: "story",
      },
    ],
  },
  {
    id: "book-fana-courage",
    title: "Fana and the Injured Doves",
    subtitle: "Empathy, Standing Up Against Harm & Kindness",
    section: "shared",
    ageRange: "Ages 8–10",
    readingMinutes: 6,
    coverTone: "teal",
    coverImage: sunriseSolidarityCoverImg,
    sourceCredit:
      "Adapted from African Storybook (CC-BY 4.0) • Originally by Foziya Mohammed & Jesse Breytenbach, Debre Birhan, Ethiopia",
    description:
      "Set in Debre Birhan, Ethiopia, Grade 3 student Fana shows quiet courage when she stops older kids from hurting doves—teaching classmates how kindness protects everyone.",
    trustedAdultPrompt:
      "Ask someone at home: When you see someone or something smaller being hurt, what is a safe way to stand up or get an adult?",
    pages: [
      {
        pageNumber: 1,
        chapterTitle: "Chapter 1: A Crisp Morning in Debre Birhan",
        paragraphs: [
          "In the highland town of Debre Birhan, crisp morning wind brushed across the eucalyptus trees outside Fana's schoolyard. Eight-year-old Fana was a thoughtful Grade 3 student who carried a neat blue notebook and always saved breadcrumbs from her breakfast for the little gray doves nesting near the stone wall.",
          "Every morning before the school bell rang, the doves cooed softly and hopped near Fana's shoes. She never chased or frightened them, so they trusted her completely.",
          "Her teacher, Ato Bekele, often reminded the class: 'True wisdom is shown in how we treat those who are smaller or quieter than we are.'",
        ],
        keyLesson: "True strength is gentle and protects anyone smaller or vulnerable.",
        illustrationType: "story",
      },
      {
        pageNumber: 2,
        chapterTitle: "Chapter 2: Stones by the School Wall",
        paragraphs: [
          "One Tuesday after lunch, Fana heard loud laughter and sharp cries near the back fence. She hurried around the corner and froze. Three older students were throwing stones at the doves' nest on the branch, laughing whenever a bird fluttered in panic.",
          "A tiny dove tumbled onto the dry grass with a bent wing, too scared to fly. Fana's heart beat fast. She was smaller than the three older students, and for a second she felt afraid to speak.",
          "Then she looked at the trembling bird on the grass and knew staying silent would let the harm continue.",
        ],
        keyLesson: "Even when your heart beats fast, speaking up or calling a helper can stop harm.",
        illustrationType: "boundaries",
      },
      {
        pageNumber: 3,
        chapterTitle: "Chapter 3: A Firm Voice and Safe Help",
        paragraphs: [
          "'Stop throwing stones! You are hurting them!' Fana called out clearly, stepping just close enough to shield the injured dove without getting within arm's reach of the bullies.",
          "One of the older boys scowled. 'They are just birds. Mind your own business!'",
          "Fana knew she did not need to fight them alone. While keeping the dove safe in sight, she waved loudly toward her friend Dawit by the classroom door: 'Dawit! Please call Teacher Bekele right now!'",
          "Hearing that a teacher was coming, the stone-throwers dropped their rocks and walked away quickly.",
        ],
        keyLesson: "You never have to face bullies alone—call a friend and bring a trusted adult immediately.",
        illustrationType: "support",
      },
      {
        pageNumber: 4,
        chapterTitle: "Chapter 4: Caring for the Hurt Wing",
        paragraphs: [
          "Teacher Bekele arrived within seconds and helped Fana gently lift the trembling dove into a clean cardboard box lined with soft cloth. Together, they carried it to the school nurse's room, where the nurse checked its wing and gave it water.",
          "'Fana, you showed two kinds of courage today,' Teacher Bekele told the whole class that afternoon. 'First, you spoke up for someone who could not speak. Second, you got adult help right away instead of fighting.'",
          "The classmates clapped softly so they wouldn't startle the resting dove inside its box.",
        ],
        keyLesson: "Kindness and asking adults for help stop bullying and protect others safely.",
        illustrationType: "peer",
      },
      {
        pageNumber: 5,
        chapterTitle: "Chapter 5: Apologies and Respect",
        paragraphs: [
          "The next day, Teacher Bekele met calmly with the three students who had thrown the stones. He explained why hurting animals—or teasing and hitting smaller classmates—causes real pain and breaks school rules.",
          "One boy looked down at his shoes, embarrassed. 'I thought it was just a game,' he admitted quietly. 'I didn't think about how scared the bird felt.'",
          "Instead of shouting, Teacher Bekele invited them to help build a wooden birdhouse and take turns refilling the water dish in the courtyard.",
        ],
        keyLesson: "Respect means thinking about how our actions make others feel—never hurting for 'fun'.",
        illustrationType: "consent",
      },
      {
        pageNumber: 6,
        chapterTitle: "Chapter 6: Flying Back Home",
        paragraphs: [
          "Two weeks later, the little gray dove's wing had healed completely. On Friday afternoon, the entire Grade 3 class gathered in the sunny courtyard as Fana opened the box.",
          "The dove hopped onto the edge, blinked in the sunlight, and soared straight up into the eucalyptus branches with a cheerful flutter of wings.",
          "From that day on, Fana's schoolyard became known for its Peace & Kindness Club, where every student—girl or boy—watched out for one another and made sure nobody felt alone or bullied.",
        ],
        keyLesson: "When children choose empathy and speak up together, the whole school becomes safer.",
        illustrationType: "rights",
      },
    ],
  },
  {
    id: "book-abula-boys-respect",
    title: "Abula's Wise Choice",
    subtitle: "Boys' Emotions, Respect & True Strength",
    section: "boys",
    ageRange: "Ages 8–10",
    readingMinutes: 6,
    coverTone: "teal",
    coverImage: abulaWiseCoverImg,
    sourceCredit:
      "Inspired by African Storybook 'A Father's Lesson' (CC-BY 4.0) by Abraham Bereket & Adonay Gebru, Ethiopia",
    description:
      "Abula learns that real strength isn't hiding feelings, shouting, or acting tough—it is honesty, listening to 'No', protecting friends, and talking openly with parents.",
    trustedAdultPrompt:
      "Ask a father, brother, or coach: How can boys show real courage through kindness and honesty?",
    pages: [
      {
        pageNumber: 1,
        chapterTitle: "Chapter 1: The Tough-Boy Myth",
        paragraphs: [
          "Nine-year-old Abula lived near the green hills outside town and loved running races across the field. Lately, though, some older boys near the football pitch told him, 'Real boys never say sorry, never share when they feel sad, and never listen to girls.'",
          "Abula wanted to fit in with the older boys, so he started hiding his worries. When he tripped and scraped his knee or felt nervous before a math quiz, he frowned hard and pushed anyone away who tried to help.",
          "Even at home, when his younger sister Sara asked for her turn with the football, Abula snapped, 'Go away! You cannot play!'",
        ],
        keyLesson: "Pretending you have no feelings or being rough with others is a harmful myth—not real strength.",
        illustrationType: "story",
      },
      {
        pageNumber: 2,
        chapterTitle: "Chapter 2: A Walk with Father",
        paragraphs: [
          "Abula's father noticed how tense and unhappy his son seemed all week. On Saturday morning, instead of scolding him in front of everyone, Father invited Abula to walk together along the quiet path to the spring.",
          "'Abula,' Father said gently, 'you look like you are carrying a heavy stone in your pocket. What is bothering you?'",
          "At first Abula stayed quiet. Then his eyes filled with tears, and he blurted out everything—how the older boys laughed if anyone cried, and how confused he felt inside.",
          "Father nodded warmly. 'Tears and worries do not make a boy weak, my son. Holding anger inside until it hurts you or your sister—that is what weighs you down.'",
        ],
        keyLesson: "Boys have every right to cry, feel worried, and talk honestly with trusted adults.",
        illustrationType: "support",
      },
      {
        pageNumber: 3,
        chapterTitle: "Chapter 3: The Rule of 'Stop' and 'No'",
        paragraphs: [
          "As they rested under a wild olive tree, Father taught Abula a rule every strong person lives by. 'At school, on the pitch, or at home, what should happen the very second someone says Stop or No?'",
          "'You stop right away,' Abula answered softly.",
          "'Exactly,' Father smiled. 'Whether it is roughhousing, teasing, borrowing someone's notebook, or hugging a friend—listening the first time someone says No shows self-control and respect. And remember: body boundaries protect boys too. Nobody is ever allowed to hit, bully, or touch your private parts.'",
        ],
        keyLesson: "True strength respects everyone's 'No' immediately—and knows boys' bodies are protected too.",
        illustrationType: "consent",
      },
      {
        pageNumber: 4,
        chapterTitle: "Chapter 4: Standing Up on the Pitch",
        paragraphs: [
          "On Monday afternoon, Abula returned to the football pitch. Soon, Sara and two classmates walked over carrying water bottles and asked to join the passing drill. One of the older boys laughed and blocked Sara's path, trying to knock her cap off.",
          "Abula remembered his walk with Father. His stomach fluttered, yet he stepped forward calmly beside his sister. 'Stop. She said no, and everyone gets a fair turn on this field,' Abula said clearly.",
          "To Abula's surprise, three other boys nodded in agreement. 'Yeah, let them play,' they said. Seeing the group united, the older boy backed down.",
        ],
        keyLesson: "Real allies stand beside girls and classmates when anyone tries to tease or disrespect them.",
        illustrationType: "peer",
      },
      {
        pageNumber: 5,
        chapterTitle: "Chapter 5: Saying Sorry and Fixing Mistakes",
        paragraphs: [
          "After the match, Abula walked home beside Sara. He stopped by the gate and looked at her honestly. 'Sara, I am sorry I shouted at you last week and would not share the ball. You are actually a great goalkeeper.'",
          "Sara grinned from ear to ear and bumped fists with him. 'Apology accepted! Next time I will teach you my corner kick.'",
          "Abula felt lighter than he had in weeks—like the heavy stone in his pocket had finally vanished.",
        ],
        keyLesson: "Admitting mistakes and treating sisters and classmates as equals takes genuine courage.",
        illustrationType: "boundaries",
      },
      {
        pageNumber: 6,
        chapterTitle: "Chapter 6: A New Kind of Leader",
        paragraphs: [
          "By the end of the term, Abula's coach named him team captain—not because he shouted the loudest, but because he checked on teammates when they felt down, respected every player, and asked teachers for help whenever a conflict got too big.",
          "When younger boys asked him what made a good captain, Abula always smiled and said, 'Be honest, listen to No, protect your friends, and never be afraid to talk to someone you trust.'",
        ],
        keyLesson: "Kindness, respect, and asking for help make boys confident and trustworthy leaders.",
        illustrationType: "rights",
      },
    ],
  },
  {
    id: "book-safe-secrets-circle",
    title: "The Brave Voice of Selam & Dawit",
    subtitle: "Safe Surprises vs. Unsafe Secrets & Helpline 936",
    section: "shared",
    ageRange: "Ages 8–10",
    readingMinutes: 5,
    coverTone: "coral",
    coverImage: selamDawitCoverImg,
    sourceCredit:
      "SafeSteps Ethiopia Child Protection Storybook • Grounded in Ethiopian Child Helpline (936) Guidelines",
    description:
      "Twins Selam and Dawit learn how to tell the difference between happy birthday surprises and heavy, unsafe secrets—and why nobody can buy a child's silence with gifts.",
    trustedAdultPrompt:
      "Practice together at home: Name one happy surprise and one unsafe secret you would tell a parent immediately.",
    pages: [
      {
        pageNumber: 1,
        chapterTitle: "Chapter 1: Grandmother's Woven Scarf",
        paragraphs: [
          "Ten-year-old twins Selam and Dawit whispered excitedly behind the kitchen curtain. Their mother had spent three weeks weaving a cream-and-gold cotton netela scarf for Grandmother's 70th birthday celebration on Sunday.",
          "'We will keep it hidden in the cedar chest until Sunday afternoon!' Dawit grinned, holding a finger to his lips. Both twins felt warm and bubbly inside because they knew Grandmother would burst into tears of joy when she opened the box.",
          "'That,' Mother smiled, tapping Dawit's nose, 'is a safe, happy surprise. Everybody will know about it soon, and nobody feels scared.'",
        ],
        keyLesson: "A safe surprise makes people happy, ends soon, and never makes you feel scared or guilty.",
        illustrationType: "story",
      },
      {
        pageNumber: 2,
        chapterTitle: "Chapter 2: When a Secret Feels Heavy",
        paragraphs: [
          "Two days later, Selam remembered a lesson from her school counselor about another kind of secret—an unsafe secret. 'Wait,' she asked Dawit over homework, 'how can you tell right away if a secret is unsafe?'",
          "Dawit flipped open his SafeSteps notebook. 'Number one: if the secret makes your chest feel heavy, worried, or afraid. Number two: if someone tells you, Do not tell your mother or father, or you will get in trouble!'",
          "'Yes!' Selam added. 'And number three: any secret about touching, strange photos, or going somewhere alone with someone.'",
        ],
        keyLesson: "Safe adults never ask children to keep scary, confusing, or touch-related secrets from parents.",
        illustrationType: "boundaries",
      },
      {
        pageNumber: 3,
        chapterTitle: "Chapter 3: The Sweet-Trick Warning",
        paragraphs: [
          "On Friday afternoon, as the twins walked past the market kiosk, a stranger offered Dawit a shiny pack of sweets and a new phone charger, whispering, 'Just come behind the wall with me for five minutes and do not tell your sister.'",
          "Dawit's tummy warning bell rang loudly. He remembered immediately: real kindness never asks a child to hide from family or trade silence for treats, money, or rides.",
          "Dawit stepped backward right beside Selam. 'No!' he said firmly, and both twins hurried straight into Auntie Marta's busy bakery next door.",
        ],
        keyLesson: "Never accept gifts, money, or rides in exchange for secrecy or going somewhere alone.",
        illustrationType: "consent",
      },
      {
        pageNumber: 4,
        chapterTitle: "Chapter 4: Telling Auntie Marta Right Away",
        paragraphs: [
          "Inside the bakery, Selam and Dawit did not pretend nothing happened. Still catching their breath, they told Auntie Marta everything—what the man looked like, what he offered, and where he was standing.",
          "Auntie Marta immediately stepped outside with another shopkeeper to warn neighbors and walked the twins all the way home to their parents. Nobody scolded Dawit or Selam; instead, their parents praised them for acting fast.",
          "'Even when nothing bad happened because you walked away, telling an adult protects other children in the neighborhood too,' Father said.",
        ],
        keyLesson: "Tell a safe adult immediately even if you escaped—your report protects other kids too.",
        illustrationType: "support",
      },
      {
        pageNumber: 5,
        chapterTitle: "Chapter 5: Remembering Helpline 936",
        paragraphs: [
          "That evening, Mother checked that both twins knew how to reach help even if she and Father were away at work. Together they repeated the toll-free numbers written inside the kitchen cupboard: 936 for Hiwot Ethiopia Child Helpline, and 911 for Police Emergency & Child Protection Units.",
          "'You do not need airtime or money to dial 936 or 911,' Mother reminded them. 'Trained helpers answer in your language and connect children to safe adults.'",
          "On Sunday afternoon, Grandmother finally opened her woven scarf, and everyone cheered—happy that safe surprises bring joy, while unsafe secrets never stay hidden.",
        ],
        keyLesson: "Remember Ethiopia's toll-free numbers: 936 (Child Helpline) and 911 (Emergency).",
        illustrationType: "rights",
      },
    ],
  },
  {
    id: "book-walk-and-screens",
    title: "Bright Paths & Safe Screens",
    subtitle: "Walking Safely to School & Online Protection",
    section: "shared",
    ageRange: "Ages 8–10",
    readingMinutes: 5,
    coverTone: "coral",
    coverImage: brightPathsCoverImg,
    sourceCredit:
      "SafeSteps Ethiopia School & Digital Safety Guide • Grounded in Community Child Protection Standards",
    description:
      "Mekdes, Dawit, and their friends learn two smart sets of safety rules: walking together on bright streets to school, and keeping names, photos, and chats safe on phones.",
    trustedAdultPrompt:
      "Walk your school path with a family member and agree together on which apps or games are safe to use at home.",
    pages: [
      {
        pageNumber: 1,
        chapterTitle: "Chapter 1: Walking in a Group at 7:30",
        paragraphs: [
          "Every school morning at 7:30 sharp, Mekdes, Dawit, and three neighbors met at the corner bakery before heading to primary school. Walking together turned the fifteen-minute walk into the brightest part of their day.",
          "They always stayed on the wide main road past open tailor shops, fruit stands, and crossing guards. Even when a narrow back alley looked two minutes shorter, they skipped it.",
          "'Shortcuts are lonely and hidden,' Mekdes explained to her little cousin on his first week of school. 'Bright, busy streets mean safe neighbors can always see us.'",
        ],
        keyLesson: "Walk with friends or safe adults on bright, familiar roads—never take lonely shortcuts.",
        illustrationType: "peer",
      },
      {
        pageNumber: 2,
        chapterTitle: "Chapter 2: Safe Arrival Check-In",
        paragraphs: [
          "One afternoon, heavy rain delayed school dismissal by twenty minutes. Instead of walking home alone in the drizzle, Mekdes and her friends waited inside the school gate under the guard's shelter until a parent and teacher walked the group together.",
          "Whenever routes changed or rain came early, they told a teacher or parent right away so nobody worried or searched alone.",
          "Safe routines—knowing your route, walking together, and checking in—keep every child protected.",
        ],
        keyLesson: "Always tell your parent or teacher if your route or dismissal time changes.",
        illustrationType: "support",
      },
      {
        pageNumber: 3,
        chapterTitle: "Chapter 3: Keep Personal Clues Private Online",
        paragraphs: [
          "On Saturday afternoon, Dawit borrowed his older sister's tablet to play a word puzzle game. Before he typed anything, a chat box popped up asking: 'Hi! What is your full name, school, and phone number?'",
          "Dawit paused and called his sister over. 'Look! Just like our SafeSteps nickname rule, I should never give my real name, school uniform photo, or neighborhood online!'",
          "'Smart catch!' his sister praised, helping him switch the game's privacy setting to offline-only and use a playful animal nickname instead.",
        ],
        keyLesson: "Never share your real name, photo, school, or address on phones, games, or apps.",
        illustrationType: "cyber",
      },
      {
        pageNumber: 4,
        chapterTitle: "Chapter 4: If Someone Scary Messages You",
        paragraphs: [
          "'What if someone in a video app sends a weird picture, tries to chat privately, or tells me not to show my parents?' Dawit asked.",
          "'Do not reply and do not feel ashamed,' his sister answered gently. 'Close or lock the screen right away and hand the phone to me, Mom, or Dad. You will never be blamed for something creepy someone else sent.'",
          "She reminded him never to agree to meet anyone from the internet in real life, no matter how friendly they pretend to be.",
        ],
        keyLesson: "Close scary messages immediately, tell a grown-up, and never meet online strangers.",
        illustrationType: "boundaries",
      },
      {
        pageNumber: 5,
        chapterTitle: "Chapter 5: Kind Words Everywhere",
        paragraphs: [
          "Before putting the tablet away for dinner, Mekdes, Dawit, and their family made a Family Digital Promise: kind words in real life and kind words on screens, never sharing embarrassing photos of classmates, and screens off before bedtime.",
          "Whether walking along sunny Ethiopian streets or reading on a screen at home, knowing how to spot tricks and reach trusted helpers makes every day safe and joyful.",
        ],
        keyLesson: "Use kind words online and offline, ask before downloading apps, and tell adults right away.",
        illustrationType: "rights",
      },
    ],
  },
];
