import Image from "next/image";
import type { ReactNode } from "react";
import {
  BookOpen,
  Check,
  ChevronsDown,
  ClipboardCheck,
  Clock,
  Gift,
  GraduationCap,
  Minus,
  Plus,
  ShieldCheck,
  Target,
  TriangleAlert,
  Users,
} from "lucide-react";

const IMG = "/mesaposta";
const CHECKOUT_URL = "https://pay.hotmart.com/E108929403U?checkoutMode=10";
const display = "font-display";

/* ------------------------------------------------------------------ */
/* Conteúdo                                                            */
/* ------------------------------------------------------------------ */

const KIT = "150份现成的中文教案，下载后今天就能在课堂上使用！";

const HERO_BULLETS = [
  "终身访问",
  "通过电子邮件即时发送",
  "7天无条件退款保证",
];

const INCLUDES_TOP = [
  "150份现成的中文教案，下载后今天就能在课堂上使用！",
  "每节课都有清晰的教学目标",
  "每个教学环节的时间分配",
  "每个主题的词汇与句型",
  "附带教学步骤的互动课堂活动",
  "跟踪学生进度的评估标准",
  "赠品01：100个5分钟课堂破冰与热身小游戏",
  "赠品02：高清拼音与笔顺记忆闪卡合集",
  "赠品03：中文课堂激励与闯关积分系统",
  "赠品04：中国传统节日主题文化活动包",
];

const INCLUDES_BOTTOM = [
  "可直接打印、在课堂上使用的模板",
  "PDF及数字格式的现成资料",
  "即时访问、安全下载、无限次使用",
];

const TRUST_BADGES = [
  { label: "7天退款保证", icon: null },
  { label: "即时访问", icon: "icone-acesso.png" },
  { label: "专属客服支持", icon: "icone-suporte.png" },
  { label: "满意保证", icon: "icone-satisfacao.png" },
  { label: "100%安全购买", icon: "icone-compra-segura.png" },
];

// O que vem dentro de cada plano de aula (seções que aparecem nas páginas do mockup).
const LESSON_PARTS = [
  {
    icon: Target,
    title: "教学目标",
    text: "每份教案开头都写明学生在本节课结束时需要学会和做到的内容。",
  },
  {
    icon: Clock,
    title: "时间分配",
    text: "每个环节用多少时间一目了然，让整节课从头到尾节奏紧凑、不慌不忙。",
  },
  {
    icon: BookOpen,
    title: "词汇与句型",
    text: "本课主题的词汇和句型都已整理好，方便你清楚地讲解。",
  },
  {
    icon: Users,
    title: "互动活动",
    text: "课堂活动的详细步骤，让学生真正参与进来、反复练习。",
  },
  {
    icon: ClipboardCheck,
    title: "课堂评估",
    text: "简单明了的评估标准，帮你了解每个学生已经掌握了什么、还需要加强什么。",
  },
];

const BONUSES = [
  {
    title: "100个5分钟课堂破冰与热身小游戏",
    img: "bonus-01-jogos.webp",
    text: "简短有趣的小活动，让课堂一开始就充满活力，打破沉默，让全班迅速进入学习状态。",
    price: "原价 $19.90",
  },
  {
    title: "高清拼音与笔顺记忆闪卡合集",
    img: "bonus-02-flashcards.webp",
    text: "拼音卡和笔顺卡，提供可打印版和数字互动版，帮助学生通过图像记住汉字。",
    price: "原价 $24.90",
  },
  {
    title: "中文课堂激励与闯关积分系统",
    img: "bonus-03-pontos.webp",
    text: "汉语学习护照和趣味奖励贴纸，把课堂变成闯关游戏，让全班保持学习动力。",
    price: "原价 $24.90",
  },
  {
    title: "中国传统节日主题文化活动包",
    img: "bonus-04-festas.webp",
    text: "全年节日主题教案：春节、中秋节、端午节以及中国传统历法中的其他重要节日。",
    price: "原价 $29.90",
  },
];

const FEATURES = [
  {
    img: "icone-imprime.jpg",
    title: "轻松打印",
    text: "在家、在学校或任何地方都能下载并打印教案和辅助材料。高清品质，可直接带进课堂使用。",
  },
  {
    img: "icone-acceso-seguro.png",
    title: "安全即时访问",
    text: "订单处理完成后，你会在邮箱中收到下载全部资料的直接链接，马上就能使用所有内容。",
  },
  {
    img: "icone-download.png",
    title: "轻松保存与整理",
    text: "所有资料都按类别整理在文件夹中。下载后保存在你喜欢的位置，随时取用你的课程资料。",
  },
];

const WHY = [
  "节省大量备课时间：每节课都已准备好，教学目标、时间安排和课堂活动一应俱全。",
  "每节课都按照精心设计的顺序展开，让学生学得会、练得够、记得牢。",
  "互动活动让全班从头到尾积极参与。",
  "评估标准让你清楚看到每个学生的进步。",
  "你的课堂会变得更有条理、更专业，每周都保持稳定的教学质量。",
];

const FOR_WHOM = [
  "希望节省备课时间的中文老师。",
  "需要统一教学内容的学校和语言培训机构。",
  "开设线下或线上课程的中文私教老师。",
  "想要一套可靠教学基础的新手老师。",
  "希望学生的中文进步得更快的每一位老师。",
];

const OFFER_ITEMS = [
  "所有可打印、可直接在课堂使用的资料。",
  "150份现成的中文教案，下载后今天就能在课堂上使用！",
  "每节课包含教学目标、时间分配、词汇、活动与评估",
  "赠品01：100个5分钟课堂破冰与热身小游戏",
  "赠品02：高清拼音与笔顺记忆闪卡合集",
  "赠品03：中文课堂激励与闯关积分系统",
  "赠品04：中国传统节日主题文化活动包",
  "PDF及数字格式的现成资料",
  "即时访问、安全下载、无限次使用",
  "终身访问",
  "通过电子邮件即时发送",
];

const FAQ: { q: string; a: ReactNode }[] = [
  {
    q: "我如何获得资料？",
    a: (
      <>
        付款确认后，<strong>你会自动在邮箱中收到全部资料</strong>。
        <br />
        无需发送付款凭证，也不需要任何额外步骤：我们的系统会<strong>即时、安全地</strong>发送所有内容。
        <br />
        请在购买时确认邮箱地址填写正确。
      </>
    ),
  },
  {
    q: "资料是实体的还是电子版？",
    a: (
      <>
        <strong>资料是100%电子版</strong>，但<strong>可以直接打印</strong>，在家、学校或打印店用任何打印机都可以。
        <br />
        每个文件都是高清品质，并按文件夹整理好，你可以<strong>只打印需要的部分</strong>，方便又省钱。
      </>
    ),
  },
  {
    q: "有退款保证吗？",
    a: (
      <>
        当然有！💙
        <br />
        我们提供<strong>7天无条件退款保证</strong>。
        <br />
        你可以先查看资料、慢慢浏览，如果因为任何原因不符合你的期待，都可以申请全额退款。没有麻烦，不问原因。
        <br />
        我们希望你买得放心。
      </>
    ),
  },
  {
    q: "有问题时可以联系客服吗？",
    a: (
      <>
        当然可以！
        <br />
        我们的团队提供<strong>一对一客服支持</strong>。
        <br />
        如果你有任何问题，或者在使用资料时需要帮助，只需通过收到资料的邮箱联系我们。我们会认真、尽快地回复你。
      </>
    ),
  },
];

/* ------------------------------------------------------------------ */
/* Peças de clay                                                       */
/* ------------------------------------------------------------------ */

/** Seção azul: equivale às seções coloridas da página original. */
function BlueSlab({ id, className = "", children }: { id?: string; className?: string; children: ReactNode }) {
  return (
    <section id={id} className={`clay-red-slab relative w-full overflow-hidden py-14 text-white ${className}`}>
      <div className="relative z-10">{children}</div>
    </section>
  );
}

/** Seção clara: equivale às seções brancas da página original. */
function LightSection({ id, className = "", children }: { id?: string; className?: string; children: ReactNode }) {
  return (
    <section id={id} className={`relative w-full py-16 ${className}`}>
      {children}
    </section>
  );
}

function Container({ className = "", children }: { className?: string; children: ReactNode }) {
  return <div className={`mx-auto w-full max-w-[680px] px-4 sm:px-6 ${className}`}>{children}</div>;
}

/** Destaque dourado sobre o azul. */
function Mark({ children }: { children: ReactNode }) {
  return <span className="text-gold">{children}</span>;
}

function SoftMark({ children }: { children: ReactNode }) {
  return <span className="text-gold font-bold">{children}</span>;
}

function CheckOrb({ size = "md" }: { size?: "sm" | "md" }) {
  const dims = size === "sm" ? "h-6 w-6" : "h-7 w-7";
  return (
    <span
      className={`clay-orb inline-flex ${dims} shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-emerald-400 to-emerald-600 text-white`}
    >
      <Check className={size === "sm" ? "h-3.5 w-3.5" : "h-4 w-4"} strokeWidth={3.5} />
    </span>
  );
}

function CheckList({ items, onBlue = false, className = "" }: { items: string[]; onBlue?: boolean; className?: string }) {
  return (
    <ul className={`flex flex-col gap-3.5 ${className}`}>
      {items.map((item) => (
        <li key={item} className="flex items-start gap-3">
          <CheckOrb />
          <span className={`pt-0.5 text-base font-medium leading-relaxed ${onBlue ? "text-white" : "text-ink"}`}>
            {item}
          </span>
        </li>
      ))}
    </ul>
  );
}

function CtaButton({ href, children, className = "" }: { href: string; children: ReactNode; className?: string }) {
  return (
    <a
      href={href}
      className={`clay-button ${display} inline-flex min-h-16 w-full items-center justify-center rounded-[20px] px-6 py-3 text-center text-base font-black tracking-wide sm:text-lg sm:w-auto ${className}`}
    >
      {children}
    </a>
  );
}

function IconOrb({ children, tone = "blue" }: { children: ReactNode; tone?: "blue" | "white" }) {
  const toneClass =
    tone === "blue"
      ? "bg-gradient-to-br from-[#1e5a9e] to-[#0d2f57] text-white"
      : "bg-gradient-to-br from-white to-[#e3ecf8] text-love-600";
  return (
    <span className={`clay-orb inline-flex h-16 w-16 shrink-0 items-center justify-center rounded-full ${toneClass}`}>
      {children}
    </span>
  );
}

function SectionTitle({ children, onBlue = false, className = "" }: { children: ReactNode; onBlue?: boolean; className?: string }) {
  return (
    <h2
      className={`${display} text-center text-3xl font-black leading-[1.1] tracking-tight sm:text-4xl md:text-5xl ${
        onBlue ? "text-white" : "text-ink"
      } ${className}`}
    >
      {children}
    </h2>
  );
}

/* ------------------------------------------------------------------ */
/* Página                                                              */
/* ------------------------------------------------------------------ */

export default function PlanosChinesPage() {
  return (
    <div className="relative min-h-screen overflow-x-hidden">
      {/* Luz ambiente do canvas */}
      <div aria-hidden className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
        <div className="absolute -left-[10%] -top-[10%] h-[60vh] w-[60vh] rounded-full bg-[#0d2f57]/10 blur-3xl" />
        <div className="absolute -right-[10%] top-[20%] h-[60vh] w-[60vh] rounded-full bg-[#1e5a9e]/10 blur-3xl" />
      </div>

      {/* Barra promocional fixa */}
      <div className="fixed inset-x-0 top-0 z-50">
        <div
          className={`${display} clay-topbar flex h-11 w-full items-center justify-center gap-1.5 px-4 text-center text-[15px] font-extrabold tracking-wide text-white`}
        >
          本页面
          <span className="animate-clay-blink rounded-full bg-white px-2.5 py-0.5 text-love-600 underline underline-offset-2">
            今天
          </span>
          限时优惠！
        </div>
      </div>

      <main className="flex flex-col pt-11">
        {/* 1 · HERO */}
        <BlueSlab className="pt-8! sm:pt-12!">
          <Container className="flex flex-col items-center text-center">
            <h1 className={`${display} px-2 text-[30px] font-extrabold leading-[1.18] tracking-tight sm:text-5xl md:text-6xl`}>
              <Mark>150份现成的中文教案</Mark>，下载后<Mark>今天就能在课堂上使用！</Mark>
            </h1>

            <Image
              src={`${IMG}/planos-principal.webp`}
              alt={KIT}
              width={1019}
              height={709}
              priority
              className="mx-auto mt-7 w-full"
            />

            <p className="mt-7 text-lg font-medium leading-relaxed text-white/95 sm:text-xl">
              完整、拿来就能用的中文课程，包含<SoftMark>教学目标、时间分配、词汇、互动活动和评估</SoftMark>
              ，帮你节省大量备课时间，让学生进步得更快。
            </p>

            <CheckList items={HERO_BULLETS} onBlue className="mt-8 w-full text-left" />

            <CtaButton href="#oferta" className="mt-10">
              我要获取全部教案
            </CtaButton>
          </Container>
        </BlueSlab>

        {/* 2 · O que inclui */}
        <LightSection>
          <Container>
            <h2 className={`${display} text-center text-3xl font-black leading-[1.1] tracking-tight text-ink sm:text-4xl md:text-5xl`}>
              <span className="text-love-500">《{KIT}》</span>包含哪些内容？
            </h2>

            <CheckList items={INCLUDES_TOP} className="mt-10" />

            <Image
              src={`${IMG}/planos-principal.webp`}
              alt={`${KIT}资料`}
              width={1019}
              height={709}
              className="mt-8 w-full"
            />

            <CheckList items={INCLUDES_BOTTOM} className="mt-10" />
          </Container>
        </LightSection>

        {/* 3 · Selos de confiança */}
        <LightSection className="pt-0">
          <Container className="grid grid-cols-1 gap-5">
            {TRUST_BADGES.map((badge) => (
              <div key={badge.label} className="clay-card flex flex-col items-center gap-3 rounded-[32px] px-6 py-6 text-center">
                {badge.icon ? (
                  <Image src={`${IMG}/${badge.icon}`} alt="" width={512} height={512} className="h-[84px] w-[84px]" />
                ) : (
                  <span className="clay-orb inline-flex h-[84px] w-[84px] items-center justify-center rounded-full bg-gradient-to-br from-emerald-400 to-emerald-600 text-white">
                    <Check className="h-11 w-11" strokeWidth={3.5} />
                  </span>
                )}
                <span className={`${display} text-2xl font-extrabold text-ink`}>{badge.label}</span>
              </div>
            ))}
          </Container>
        </LightSection>

        {/* 4 · Você terá acesso a + 5 · Datas + 6 · Bônus */}
        <BlueSlab id="conteudo">
          <Container>
            <SectionTitle onBlue>
              购买<Mark>《{KIT}》</Mark>，你将获得：
            </SectionTitle>

            <article className="clay-red-card mt-10 flex flex-col gap-5 rounded-[32px] p-4 sm:p-8">
              <h3 className={`${display} px-2 text-center text-2xl font-extrabold leading-tight text-white`}>
                150节完整课程，拿来就能用
              </h3>
              <Image src={`${IMG}/planos-principal.webp`} alt={KIT} width={1019} height={709} className="w-full" />
            </article>

            <h3 className={`${display} mt-12 text-center text-2xl font-extrabold leading-tight text-white sm:text-3xl`}>
              <Mark>每份教案</Mark>都包含：
            </h3>

            <div className="mt-8 flex flex-col gap-6">
              {LESSON_PARTS.map(({ icon: Icon, title, text }) => (
                <article key={title} className="clay-red-card flex items-start gap-4 rounded-[28px] p-5 sm:p-7">
                  <IconOrb tone="white">
                    <Icon className="h-7 w-7" strokeWidth={2.5} />
                  </IconOrb>
                  <div>
                    <h4 className={`${display} text-xl font-extrabold leading-tight text-white`}>{title}</h4>
                    <p className="mt-2 text-base font-medium leading-relaxed text-white/90">{text}</p>
                  </div>
                </article>
              ))}
            </div>

            <div className="mt-12 flex justify-center">
              <CtaButton href="#oferta">我要获取全部教案</CtaButton>
            </div>
          </Container>

          {/* 5 · Datas */}
          <Container className="mt-16">
            <div className="clay-red-card flex flex-col items-center gap-6 rounded-[48px] px-6 py-10 text-center">
              <h2 className={`${display} text-3xl font-black leading-[1.15] tracking-tight text-white sm:text-4xl md:text-5xl`}>
                在<Mark>12月12日、13日和14日</Mark>购买，还可额外获得
              </h2>
              <IconOrb tone="white">
                <ChevronsDown className="h-8 w-8" strokeWidth={3} />
              </IconOrb>
            </div>
          </Container>

          {/* 6 · Bônus */}
          <Container className="mt-16">
            <SectionTitle onBlue>
              <Mark>专属赠品</Mark>，让你的课堂更完整
            </SectionTitle>
            <div className="mt-8 flex justify-center">
              <IconOrb tone="white">
                <Gift className="h-8 w-8" strokeWidth={2.5} />
              </IconOrb>
            </div>
            <p className="mt-8 text-center text-lg font-medium leading-relaxed text-white/95">
              现在购买，你得到的不只是全部教案，还能获得<SoftMark>专属赠品</SoftMark>
              ，让你的中文课堂更生动、更直观，也更能激发学生的学习热情。
            </p>

            <div className="mt-10 flex flex-col gap-8">
              {BONUSES.map((b) => (
                <article key={b.title} className="clay-red-card flex flex-col gap-5 rounded-[32px] p-4 pb-8 text-center sm:p-8">
                  <Image src={`${IMG}/${b.img}`} alt={b.title} width={594} height={935} className="mx-auto w-full max-w-[70%]" />
                  <h3 className={`${display} px-2 text-2xl font-extrabold leading-tight text-white`}>{b.title}</h3>
                  <p className="px-2 text-left text-base font-medium leading-relaxed text-white/90">{b.text}</p>
                  <BonusPrice price={b.price} />
                </article>
              ))}
            </div>

            <div className="mt-12 flex justify-center">
              <CtaButton href="#oferta">我要获取全部教案</CtaButton>
            </div>
          </Container>
        </BlueSlab>

        {/* 7 · Recursos práticos */}
        <LightSection>
          <Container>
            <h2 className={`${display} clay-text-gradient text-center text-5xl font-black leading-[1.1] tracking-tight md:text-6xl`}>
              备课轻松，学生进步！
            </h2>
            <div className="mt-8 flex justify-center">
              <IconOrb>
                <ChevronsDown className="h-8 w-8" strokeWidth={3} />
              </IconOrb>
            </div>

            <div className="mx-auto mt-12 flex max-w-[480px] flex-col gap-8">
              {FEATURES.map((f) => (
                <div key={f.title} className="clay-card flex flex-col items-center gap-4 rounded-[32px] p-8 text-center">
                  <Image
                    src={`${IMG}/${f.img}`}
                    alt=""
                    width={512}
                    height={512}
                    className="h-32 w-32 object-contain mix-blend-multiply"
                  />
                  <h3 className={`${display} text-2xl font-extrabold leading-tight text-ink`}>{f.title}</h3>
                  <p className="text-base font-medium leading-relaxed text-muted">{f.text}</p>
                </div>
              ))}
            </div>
          </Container>
        </LightSection>

        {/* 8 · Por que + Para quem */}
        <BlueSlab>
          <Container>
            <SectionTitle onBlue>
              为什么<Mark>《{KIT}》</Mark>能改变你的课堂？
            </SectionTitle>

            <Image
              src={`${IMG}/planos-principal.webp`}
              alt={`${KIT}资料`}
              width={1019}
              height={709}
              className="mt-8 w-full"
            />

            <div className="clay-red-card mt-8 rounded-[32px] p-6 sm:p-8">
              <CheckList items={WHY} onBlue />
            </div>

            <SectionTitle onBlue className="mt-14">
              这套资料最适合谁？
            </SectionTitle>

            <div className="clay-red-card mt-10 rounded-[32px] p-6 sm:p-8">
              <CheckList items={FOR_WHOM} onBlue />
            </div>
          </Container>
        </BlueSlab>

        {/* 9 · Oferta */}
        <LightSection id="oferta" className="scroll-mt-20">
          <Container>
            <SectionTitle>我们为你准备了特别优惠</SectionTitle>
            <div className="mt-8 flex justify-center">
              <IconOrb>
                <ChevronsDown className="h-8 w-8" strokeWidth={3} />
              </IconOrb>
            </div>

            <div className="relative mt-14">
              {/* Selo "Mais vendido" sobre o card */}
              <div className="absolute -top-5 left-1/2 z-20 -translate-x-1/2">
                <span
                  className={`${display} clay-orb inline-flex items-center gap-1.5 whitespace-nowrap rounded-full bg-gradient-to-br from-white to-[#e3ecf8] px-5 py-2.5 text-sm font-black tracking-wide text-love-600`}
                >
                  🌟 最畅销
                </span>
              </div>

              <div className="clay-red-slab relative overflow-hidden rounded-[48px] px-5 pb-10 pt-14 text-white sm:px-10">
                <div className="relative z-10 flex flex-col items-center text-center">
                  <h3 className={`${display} text-3xl font-black leading-[1.15] tracking-tight sm:text-4xl`}>
                    {KIT}
                    <br />
                    <Mark>高级版</Mark>
                  </h3>

                  <Image
                    src={`${IMG}/planos-principal.webp`}
                    alt={KIT}
                    width={1019}
                    height={709}
                    className="mt-8 w-full"
                  />

                  <div className="mt-8 w-full text-left">
                    <ul className="flex flex-col gap-3">
                      {OFFER_ITEMS.map((item) => (
                        <li key={item} className="flex items-start gap-3">
                          <CheckOrb size="sm" />
                          <span className="pt-0.5 text-[15px] font-bold leading-snug text-white">{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <p className={`${display} mt-10 text-xl font-extrabold text-white/75 line-through decoration-2`}>
                    原价 $127.00
                  </p>
                  <p className={`${display} mt-1 text-2xl font-black tracking-wide`}>仅限今天</p>
                  <p className={`${display} mt-1 text-8xl font-black leading-none tracking-tight`}>$10</p>
                  <p className="mt-6 inline-flex items-center gap-2 rounded-full bg-white px-4 py-2 text-sm font-bold text-love-600 shadow-[var(--shadow-clay-orb)]">
                    <TriangleAlert className="h-4 w-4 text-[#f59e0b]" strokeWidth={2.75} />
                    可以用你当地的货币支付。
                  </p>
                  <p className="mt-6 text-sm font-bold text-white/90">一次性付款</p>

                  <CtaButton href={CHECKOUT_URL} className="mt-6 sm:min-w-[320px]">
                    立即购买
                  </CtaButton>
                  <p className="mt-3 text-xs font-bold uppercase tracking-widest text-white/85">100%安全支付</p>
                </div>
              </div>
            </div>
          </Container>
        </LightSection>

        {/* 10 · Garantia */}
        <BlueSlab>
          <Container>
            <div className="clay-red-card flex flex-col items-center gap-6 rounded-[48px] px-6 py-10 text-center sm:px-10">
              <span className="clay-orb inline-flex h-[120px] w-[120px] items-center justify-center rounded-full bg-gradient-to-br from-white to-[#e3ecf8] text-love-600">
                <ShieldCheck className="h-16 w-16" strokeWidth={2.25} />
              </span>
              <h2 className={`${display} text-3xl font-black tracking-tight sm:text-4xl`}>7天退款保证</h2>
              <p className="text-lg font-medium leading-relaxed text-white/95">
                你可以完全放心地购买。确认购买后，你有7天时间查看资料、了解每一个细节：如果不符合你的期待，可以申请全额退款，没有任何麻烦。
              </p>
              <CtaButton href={CHECKOUT_URL} className="sm:min-w-[320px]">
                立即购买
              </CtaButton>
            </div>
          </Container>
        </BlueSlab>

        {/* 11 · Quem somos + FAQ */}
        <LightSection>
          <Container>
            <h2 className={`${display} clay-text-gradient text-center text-5xl font-black leading-[1.1] tracking-tight md:text-6xl`}>
              我们是谁？
            </h2>

            <div className="mt-10 flex justify-center">
              <span className="clay-orb inline-flex h-[180px] w-[180px] items-center justify-center rounded-full bg-gradient-to-br from-[#1e5a9e] to-[#0d2f57] text-white">
                <GraduationCap className="h-24 w-24" strokeWidth={1.75} />
              </span>
            </div>

            <div className="clay-card mt-12 rounded-[32px] p-6 text-base font-medium leading-relaxed text-muted sm:p-8 sm:text-lg [&_strong]:font-bold [&_strong]:text-ink">
              老师，你好！👋
              <br />
              <br />
              我们是一个<strong>中文教师团队</strong>，非常清楚备课要花多少时间：选主题、设计活动、整理词汇，还要想好怎么评估每个学生。
              <br />
              <br />
              所以我们开始<strong>把自己的课整理成完整的教案</strong>
              ，包含教学目标、时间安排、词汇、活动和评估，这样就不用每周都从零开始。
              <br />
              <br />
              后来，越来越多的老师来向我们要这些教案，用在自己的班上。我们这才意识到，
              <strong>我们可以帮助更多老师教得更好、更轻松</strong> ✨
              <br />
              <br />
              今天，我们把这些资料整合在一起：<strong>《150份现成的中文教案，下载后今天就能在课堂上使用！》</strong>
              ，再加上让课堂更生动、更直观、更有激励作用的教学资源。
              <br />
              <br />
              我们相信，<strong>一位有时间、有好工具的老师，能改变学生的学习效果</strong>
              ，希望你在下一节课就能感受到这种变化。
              <br />
              <br />
              欢迎你！💙
            </div>

            <div className="mt-10 flex justify-center">
              <CtaButton href={CHECKOUT_URL} className="sm:min-w-[320px]">
                立即购买
              </CtaButton>
            </div>

            {/* FAQ */}
            <div className="mt-20 text-center">
              <p className={`${display} clay-text-gradient text-7xl font-black leading-none tracking-tight sm:text-8xl`}>FAQ</p>
              <h2 className={`${display} mt-3 text-2xl font-black tracking-wide text-ink sm:text-3xl`}>常见问题</h2>
            </div>

            <div className="mt-10 flex flex-col gap-5">
              {FAQ.map((item, i) => (
                <details
                  key={item.q}
                  open={i === 0}
                  className="clay-faq clay-card group rounded-[24px] px-5 py-1 hover:-translate-y-1"
                >
                  <summary className="flex min-h-16 cursor-pointer items-center gap-4 py-3">
                    <span className="clay-orb inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-[#1e5a9e] to-[#0d2f57] text-white">
                      <Plus className="faq-icon-closed h-5 w-5" strokeWidth={3} />
                      <Minus className="faq-icon-open h-5 w-5" strokeWidth={3} />
                    </span>
                    <span className={`${display} text-left text-lg font-extrabold leading-snug text-ink`}>{item.q}</span>
                  </summary>
                  <div className="pb-5 pl-14 pr-1 text-base font-medium leading-relaxed text-muted [&_strong]:font-bold [&_strong]:text-ink">
                    {item.a}
                  </div>
                </details>
              ))}
            </div>
          </Container>
        </LightSection>

        {/* 12 · Rodapé */}
        <footer className="pb-6 text-center text-[13px]">
          <div className="font-medium">
            <a href="#" className="mx-2.5 text-love-ink hover:underline">
              隐私政策
            </a>
            <span className="text-muted">|</span>
            <a href="#" className="mx-2.5 text-love-ink hover:underline">
              服务条款
            </a>
          </div>
          <p className="mt-4 text-muted">© 2026 版权所有。</p>
        </footer>
      </main>
    </div>
  );
}

function BonusPrice({ price }: { price: string }) {
  return (
    <div className="flex flex-col items-center gap-3">
      <span className="clay-orb inline-flex h-12 w-12 items-center justify-center rounded-full bg-gradient-to-br from-white to-[#e3ecf8] text-love-600">
        <Gift className="h-6 w-6" strokeWidth={2.5} />
      </span>
      <span className={`${display} text-lg font-extrabold text-white/75 line-through decoration-2`}>{price}</span>
      <span
        className={`${display} clay-orb inline-flex items-center rounded-full bg-gradient-to-br from-emerald-400 to-emerald-600 px-5 py-1.5 text-base font-black tracking-widest text-white`}
      >
        免费
      </span>
    </div>
  );
}
