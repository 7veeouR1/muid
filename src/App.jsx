import React, { useMemo, useState } from "react";
import { motion } from "framer-motion";
import {
  ArrowRight,
  BookOpen,
  Check,
  ChevronLeft,
  Clock,
  GlassWater,
  Grape,
  Heart,
  HelpCircle,
  PartyPopper,
  Sparkles,
  Utensils,
  Wine,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";

const lessons = [
  {
    id: 1,
    title: "Les tanins",
    hook: "Pourquoi certains rouges donnent la bouche sèche ?",
    category: "Goûter",
    time: "2 min",
    intro: "Les tanins, c’est cette sensation qui accroche un peu la langue et les gencives quand tu bois certains vins rouges.",
    simple: "Ils viennent surtout de la peau, des pépins du raisin, et parfois du bois utilisé pendant l’élevage.",
    image: "Comme un thé noir trop infusé : tu sens que ça accroche un peu la bouche.",
    useful: "Pour un apéro facile, évite les rouges qui accrochent beaucoup. Pour une viande rouge, ça peut très bien marcher.",
    remember: "Tanins = sensation sèche qui accroche un peu la bouche.",
    quiz: {
      question: "Les tanins donnent surtout une sensation de...",
      options: ["Sucre", "Bouche sèche", "Bulles"],
      answer: "Bouche sèche",
      explanation: "Exact. Les tanins accrochent la bouche, un peu comme un thé noir trop infusé.",
    },
  },
  {
    id: 2,
    title: "Un vin sec",
    hook: "Sec, ça ne veut pas dire que le vin assèche la bouche.",
    category: "Mots utiles",
    time: "2 min",
    intro: "Un vin sec, c’est simplement un vin qui n’a pas ou très peu de goût sucré.",
    simple: "Le mot est trompeur : un vin peut être sec et agréable, frais, doux en sensation, ou même assez puissant.",
    image: "Pense à un citron : ce n’est pas sucré, mais ce n’est pas “sec” comme du pain rassis.",
    useful: "Si tu veux un blanc pour l’apéro ou le poisson, demander un blanc sec est souvent une bonne base.",
    remember: "Sec = pas sucré. Pas forcément dur ou désagréable.",
    quiz: {
      question: "Un vin sec est surtout un vin...",
      options: ["Pas sucré", "Toujours amer", "Toujours rouge"],
      answer: "Pas sucré",
      explanation: "Oui. Sec veut surtout dire que le vin n’a pas un goût sucré marqué.",
    },
  },
  {
    id: 3,
    title: "L’acidité",
    hook: "Pourquoi certains vins donnent envie de reprendre une gorgée ?",
    category: "Goûter",
    time: "2 min",
    intro: "L’acidité apporte une sensation fraîche. Elle fait souvent saliver.",
    simple: "Elle peut rendre un vin plus léger, plus vivant, et plus agréable avec un repas.",
    image: "Comme un filet de citron sur un plat : ça réveille la bouche.",
    useful: "Pour l’apéro, le poisson, les fruits de mer ou un plat un peu gras, un vin avec de la fraîcheur peut sauver le moment.",
    remember: "Acidité = fraîcheur + salivation.",
    quiz: {
      question: "Un vin avec de l’acidité donne souvent envie de...",
      options: ["Saliver", "Dormir", "Mâcher"],
      answer: "Saliver",
      explanation: "Exact. La fraîcheur fait saliver et rend le vin plus facile à boire.",
    },
  },
  {
    id: 4,
    title: "Le poids en bouche",
    hook: "Pourquoi certains vins semblent légers et d’autres plus costauds ?",
    category: "Goûter",
    time: "2 min",
    intro: "Le poids en bouche, c’est l’impression de légèreté ou de puissance quand tu bois le vin.",
    simple: "Un vin léger se boit facilement. Un vin plus costaud prend plus de place et accompagne mieux un plat riche.",
    image: "Compare de l’eau, du lait et de la crème : ce n’est pas la même sensation dans la bouche.",
    useful: "Pour un apéro, cherche plutôt léger. Pour un plat mijoté ou une viande, tu peux aller vers plus costaud.",
    remember: "Poids en bouche = léger, moyen ou costaud.",
    quiz: {
      question: "Pour un apéro simple, tu choisis plutôt un vin...",
      options: ["Léger", "Très costaud", "Très sucré"],
      answer: "Léger",
      explanation: "Oui. À l’apéro, un vin léger fatigue moins la bouche et plaît plus facilement.",
    },
  },
  {
    id: 5,
    title: "Le millésime",
    hook: "L’année sur la bouteille, ça sert vraiment à quelque chose ?",
    category: "Lire une bouteille",
    time: "2 min",
    intro: "Le millésime, c’est l’année de récolte du raisin.",
    simple: "Comme la météo change chaque année, le vin peut changer aussi. Certaines années donnent des vins plus mûrs, d’autres plus frais.",
    image: "Comme les tomates du jardin : selon l’été, elles n’ont pas exactement le même goût.",
    useful: "Pas besoin de connaître toutes les années. Mais regarder le millésime montre déjà que tu ne prends pas au hasard.",
    remember: "Millésime = année de récolte du raisin.",
    quiz: {
      question: "Le millésime correspond à...",
      options: ["L’année de récolte", "La taille de la bouteille", "Le prix du vin"],
      answer: "L’année de récolte",
      explanation: "Oui. C’est l’année où les raisins ont été récoltés.",
    },
  },
  {
    id: 6,
    title: "Cépage",
    hook: "Le cépage, c’est quoi exactement ?",
    category: "Lire une bouteille",
    time: "2 min",
    intro: "Le cépage, c’est la variété de raisin utilisée pour faire le vin.",
    simple: "Chardonnay, Syrah, Merlot, Pinot Noir : ce sont des cépages. Chacun donne des goûts et des sensations différentes.",
    image: "Comme les variétés de pommes : une Granny Smith ne goûte pas comme une Golden.",
    useful: "Si tu aimes un vin, note le cépage. C’est souvent une bonne piste pour retrouver quelque chose qui te plaît.",
    remember: "Cépage = variété de raisin.",
    quiz: {
      question: "Syrah, Merlot et Chardonnay sont des...",
      options: ["Cépages", "Verres", "Bouchons"],
      answer: "Cépages",
      explanation: "Exact. Ce sont des variétés de raisin utilisées pour faire du vin.",
    },
  },
  {
    id: 7,
    title: "Appellation",
    hook: "Pourquoi certaines bouteilles affichent un nom de lieu ?",
    category: "Lire une bouteille",
    time: "2 min",
    intro: "Une appellation indique une zone de production avec des règles à respecter.",
    simple: "Elle peut donner une idée de l’origine du vin, et parfois du style général que tu peux attendre.",
    image: "Comme une recette locale : même plat, mais avec des règles et un endroit précis.",
    useful: "Au rayon vin, choisir une appellation connue ou cohérente avec ton budget est souvent plus rassurant qu’une étiquette trop marketing.",
    remember: "Appellation = lieu + règles de production.",
    quiz: {
      question: "Une appellation indique surtout...",
      options: ["Une origine", "La couleur du bouchon", "Le prénom du vigneron"],
      answer: "Une origine",
      explanation: "Oui. Elle indique d’où vient le vin et sous quelles règles il est produit.",
    },
  },
];

const bottleSituations = [
  {
    id: "friends",
    label: "Dîner entre amis",
    icon: Utensils,
    advice: "Prends une bouteille conviviale, pas trop puissante. Un rouge du Rhône, un Languedoc facile ou un blanc sec de Loire feront souvent le job.",
    avoid: "Évite les vins très boisés ou très lourds si tu ne connais pas le repas.",
  },
  {
    id: "birthday",
    label: "Anniversaire",
    icon: PartyPopper,
    advice: "Vise une bouteille un cran au-dessus de ton achat habituel. Entre 15 et 25 €, tu peux trouver quelque chose qui montre l’effort sans frimer.",
    avoid: "Évite la bouteille tape-à-l’œil avec une étiquette trop marketing.",
  },
  {
    id: "date",
    label: "Soirée à deux",
    icon: Heart,
    advice: "Choisis quelque chose de facile à aimer : un blanc sec pas agressif, un rouge léger, ou des bulles simples mais propres.",
    avoid: "Évite les vins trop clivants si tu ne connais pas les goûts de l’autre personne.",
  },
  {
    id: "unknown",
    label: "Je ne sais pas ce qu’on mange",
    icon: HelpCircle,
    advice: "La valeur sûre : un blanc sec, un rouge léger, ou un crémant. Ça couvre beaucoup de situations sans écraser le repas.",
    avoid: "Évite les rouges très puissants : ils peuvent vite prendre toute la place.",
  },
];

function getTodayIndex() {
  const launchDate = new Date("2026-05-10");
  const today = new Date();
  launchDate.setHours(0, 0, 0, 0);
  today.setHours(0, 0, 0, 0);
  const diffDays = Math.floor((today - launchDate) / (1000 * 60 * 60 * 24));
  return Math.max(0, diffDays % lessons.length);
}

function loadProgress() {
  try {
    return JSON.parse(localStorage.getItem("muidProgress") || "{}");
  } catch {
    return {};
  }
}

function saveProgress(progress) {
  localStorage.setItem("muidProgress", JSON.stringify(progress));
}

function getLevel(doneCount) {
  if (doneCount >= 30) return "Amateur éclairé";
  if (doneCount >= 15) return "Bon vivant";
  if (doneCount >= 7) return "À l’aise";
  return "Curieux";
}

function LessonBlock({ title, children, icon: Icon }) {
  return (
    <div className="rounded-3xl border border-black/10 bg-[#f7f3e9] p-5">
      <div className="mb-3 flex items-center gap-2 text-xs font-black uppercase tracking-[0.16em] text-[#596446]">
        <Icon className="h-4 w-4" />
        {title}
      </div>
      <div className="text-[1.03rem] font-medium leading-8 text-[#1f1c16]">{children}</div>
    </div>
  );
}

function StatCard({ icon: Icon, label, value, helper }) {
  return (
    <Card className="rounded-3xl border-black/10 bg-[#f8f4ea] shadow-none">
      <CardContent className="p-4">
        <div className="flex items-center gap-2 text-xs font-black uppercase tracking-[0.16em] text-[#596446]">
          <Icon className="h-4 w-4" />
          {label}
        </div>
        <div className="mt-3 text-3xl font-black text-[#16130f]">{value}</div>
        <div className="mt-1 text-sm font-semibold text-[#6d675c]">{helper}</div>
      </CardContent>
    </Card>
  );
}

export default function MuidApp() {
  const [view, setView] = useState("home");
  const [lessonIndex, setLessonIndex] = useState(getTodayIndex());
  const [selectedAnswer, setSelectedAnswer] = useState("");
  const [quizValidated, setQuizValidated] = useState(false);
  const [selectedSituation, setSelectedSituation] = useState("friends");
  const [progress, setProgress] = useState(loadProgress);

  const lesson = lessons[lessonIndex];
  const doneLessons = progress.doneLessons || [];
  const doneCount = doneLessons.length;
  const isLessonDone = doneLessons.includes(lesson.id);
  const level = getLevel(doneCount);
  const completion = Math.round((doneCount / lessons.length) * 100);
  const situation = bottleSituations.find((item) => item.id === selectedSituation) || bottleSituations[0];
  const quizIsCorrect = selectedAnswer === lesson.quiz.answer;

  const heroImage = useMemo(() => {
    if (view === "lesson") return "https://plus.unsplash.com/premium_photo-1719997501506-3cb2e0278db5?w=900&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTk3fHx2aW58ZW58MHx8MHx8fDA%3D";
    if (view === "helper") return "https://images.unsplash.com/photo-1597534181229-b60b8b141610?w=900&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NTgyfHx2aW58ZW58MHx8MHx8fDA%3D";
    if (view === "archive") return "https://plus.unsplash.com/premium_photo-1677327746930-1d0a4985462f?w=900&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NzIxfHx2aW58ZW58MHx8MHx8fDA%3D";
    return "https://images.unsplash.com/photo-1630449802361-569230fc6974?w=900&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NTc2fHx2aW58ZW58MHx8MHx8fDA%3D";
  }, [view]);

  function completeLesson() {
    const nextDoneLessons = Array.from(new Set([...(progress.doneLessons || []), lesson.id]));
    const nextProgress = {
      ...progress,
      doneLessons: nextDoneLessons,
      lastDoneAt: new Date().toISOString(),
    };
    setProgress(nextProgress);
    saveProgress(nextProgress);
  }

  function goToLesson(index) {
    setLessonIndex(index);
    setSelectedAnswer("");
    setQuizValidated(false);
    setView("lesson");
  }

  return (
    <main className="min-h-screen bg-[#f4f1e9] text-[#16130f]">
      <section className="mx-auto grid min-h-screen max-w-7xl gap-5 px-4 py-4 md:grid-cols-[0.94fr_1.06fr] md:px-6 md:py-6 lg:px-8">
        <header className="flex items-center justify-between md:col-span-2">
          <button onClick={() => setView("home")} className="group text-left">
            <div className="text-5xl font-black leading-none tracking-[-0.075em] text-[#16130f] transition group-hover:opacity-80 md:text-6xl">
              Muid
            </div>
            <div className="mt-1 text-[0.64rem] font-black uppercase tracking-[0.24em] text-[#596446] md:text-xs">
              Le vin simple, pour les bons moments
            </div>
          </button>

          <Badge className="rounded-full border border-black/10 bg-[#dfe7d3] px-4 py-2 text-[#1f2a17] hover:bg-[#dfe7d3]">
            {level}
          </Badge>
        </header>

        <motion.aside
          key={view}
          initial={{ opacity: 0, x: -12 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.35 }}
          className="relative min-h-[390px] overflow-hidden rounded-[2.25rem] bg-[#171511] md:min-h-full"
        >
          <img src={heroImage} alt="Table, vin et moment partagé" className="absolute inset-0 h-full w-full object-cover opacity-78" />
          <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/38 to-black/5" />
          <div className="absolute left-5 right-5 top-5 flex items-center justify-between md:left-7 md:right-7 md:top-7">
            <Badge className="rounded-full bg-white/90 px-4 py-2 text-[#171511] hover:bg-white/90">Muid</Badge>
            <Badge className="rounded-full border border-white/20 bg-black/35 px-4 py-2 text-white backdrop-blur hover:bg-black/35">
              Sans jargon
            </Badge>
          </div>
          <div className="absolute inset-x-0 bottom-0 p-6 md:p-8">
            <div className="mb-5 inline-flex items-center gap-2 rounded-full bg-[#dfe7d3] px-4 py-2 text-sm font-black text-[#1f2a17]">
              <Wine className="h-4 w-4" />
              Une notion par jour
            </div>
            <h1 className="max-w-xl text-5xl font-black leading-[0.92] tracking-[-0.06em] text-white md:text-7xl">
              Le vin simple, pour les bons moments.
            </h1>
            <p className="mt-5 max-w-xl text-lg font-semibold leading-8 text-white/78">
              Une app pour mieux choisir, mieux goûter et mieux partager une bouteille avec les gens que tu aimes.
            </p>
          </div>
        </motion.aside>

        <motion.section
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.35 }}
          className="rounded-[2.25rem] border border-black/10 bg-[#fffdf7] p-4 shadow-[0_28px_90px_rgba(36,31,24,0.10)] md:p-6"
        >
          {view === "home" && (
            <div>
              <div className="grid gap-3 sm:grid-cols-3">
                <StatCard icon={BookOpen} label="Leçons" value={doneCount} helper="terminées" />
                <StatCard icon={Sparkles} label="Niveau" value={level} helper="culture vin" />
                <StatCard icon={Clock} label="Rituel" value="2" helper="min / jour" />
              </div>

              <Card className="mt-4 overflow-hidden rounded-[2rem] border-black/10 bg-[#f7f3e9] shadow-none">
                <CardContent className="p-0">
                  <div className="grid md:grid-cols-[1.1fr_0.9fr]">
                    <div className="p-6 md:p-7">
                      <Badge className="mb-5 rounded-full bg-[#e7bca5] px-4 py-2 text-[#24140f] hover:bg-[#e7bca5]">
                        Leçon du jour
                      </Badge>
                      <h2 className="text-5xl font-black leading-[0.93] tracking-[-0.06em] text-[#16130f] md:text-6xl">
                        {lesson.title}
                      </h2>
                      <p className="mt-5 text-lg font-semibold leading-8 text-[#60594f]">{lesson.hook}</p>
                      <div className="mt-6 flex flex-wrap gap-2">
                        <Badge variant="outline" className="rounded-full border-black/10 bg-white/60 text-[#596446]">
                          {lesson.category}
                        </Badge>
                        <Badge variant="outline" className="rounded-full border-black/10 bg-white/60 text-[#596446]">
                          {lesson.time}
                        </Badge>
                      </div>
                      <Button
                        onClick={() => goToLesson(lessonIndex)}
                        className="mt-7 h-14 rounded-full bg-[#1f2a17] px-6 text-base font-black text-white hover:bg-[#334328]"
                      >
                        Découvrir la leçon du jour
                        <ArrowRight className="ml-2 h-5 w-5" />
                      </Button>
                    </div>

                    <div className="border-t border-black/10 bg-[#171511] p-6 text-white md:border-l md:border-t-0">
                      <div className="text-xs font-black uppercase tracking-[0.2em] text-[#dfe7d3]">Progression</div>
                      <div className="mt-5 flex items-end justify-between">
                        <div className="text-5xl font-black tracking-[-0.05em]">{completion}%</div>
                        <div className="text-sm font-bold text-white/55">{doneCount}/{lessons.length}</div>
                      </div>
                      <Progress value={completion} className="mt-5 h-2 bg-white/10" />
                      <p className="mt-6 text-sm font-medium leading-7 text-white/68">
                        L’objectif n’est pas de parler comme un sommelier. L’objectif, c’est de ne plus choisir au hasard.
                      </p>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <div className="mt-4 grid gap-3 sm:grid-cols-2">
                <Button
                  onClick={() => setView("helper")}
                  className="h-14 rounded-full bg-[#e7bca5] text-base font-black text-[#24140f] hover:bg-[#dfad92]"
                >
                  Je dois choisir une bouteille
                </Button>
                <Button
                  onClick={() => setView("archive")}
                  variant="outline"
                  className="h-14 rounded-full border-black/10 bg-white text-base font-black text-[#16130f] hover:bg-[#f0eadf]"
                >
                  Revoir les bases
                </Button>
              </div>
            </div>
          )}

          {view === "lesson" && (
            <div>
              <button onClick={() => setView("home")} className="mb-6 flex items-center gap-2 text-sm font-black text-[#596446]">
                <ChevronLeft className="h-4 w-4" /> Retour
              </button>

              <Badge className="mb-5 rounded-full bg-[#dfe7d3] px-4 py-2 text-[#1f2a17] hover:bg-[#dfe7d3]">
                Jour {lesson.id} · {lesson.category}
              </Badge>
              <h2 className="text-6xl font-black leading-[0.9] tracking-[-0.075em] text-[#16130f]">{lesson.title}</h2>
              <p className="mt-5 text-xl font-semibold leading-8 text-[#60594f]">{lesson.hook}</p>

              <div className="mt-7 grid gap-4">
                <LessonBlock title="C’est quoi ?" icon={Grape}>{lesson.intro}</LessonBlock>
                <LessonBlock title="En simple" icon={GlassWater}>{lesson.simple}</LessonBlock>
                <LessonBlock title="Image mentale" icon={Sparkles}>{lesson.image}</LessonBlock>
                <LessonBlock title="À quoi ça sert ?" icon={Utensils}>{lesson.useful}</LessonBlock>
              </div>

              <Card className="mt-4 rounded-3xl border-black/10 bg-[#171511] text-white shadow-none">
                <CardContent className="p-5">
                  <div className="text-xs font-black uppercase tracking-[0.18em] text-[#dfe7d3]">À retenir</div>
                  <p className="mt-3 text-xl font-black leading-8">{lesson.remember}</p>
                </CardContent>
              </Card>

              <Card className="mt-4 rounded-3xl border-black/10 bg-[#f7f3e9] shadow-none">
                <CardContent className="p-5">
                  <h3 className="text-2xl font-black tracking-[-0.04em] text-[#16130f]">Mini quiz</h3>
                  <p className="mt-2 font-semibold leading-7 text-[#60594f]">{lesson.quiz.question}</p>

                  <div className="mt-4 grid gap-3">
                    {lesson.quiz.options.map((option) => {
                      const active = selectedAnswer === option;
                      return (
                        <button
                          key={option}
                          type="button"
                          onClick={() => {
                            setSelectedAnswer(option);
                            setQuizValidated(false);
                          }}
                          className={`rounded-2xl border p-4 text-left font-black transition ${
                            active
                              ? "border-[#1f2a17] bg-[#1f2a17] text-white"
                              : "border-black/10 bg-white text-[#16130f] hover:bg-[#f0eadf]"
                          }`}
                        >
                          {option}
                        </button>
                      );
                    })}
                  </div>

                  {quizValidated && (
                    <div className={`mt-4 rounded-2xl p-4 font-semibold leading-7 ${quizIsCorrect ? "bg-[#dfe7d3] text-[#1f2a17]" : "bg-[#f0d1c2] text-[#40190f]"}`}>
                      {quizIsCorrect ? lesson.quiz.explanation : `Pas exactement. La bonne réponse : ${lesson.quiz.answer}. ${lesson.quiz.explanation}`}
                    </div>
                  )}

                  <div className="mt-5 flex flex-col gap-3 sm:flex-row">
                    <Button
                      disabled={!selectedAnswer}
                      onClick={() => setQuizValidated(true)}
                      className="h-13 flex-1 rounded-full bg-[#1f2a17] font-black text-white hover:bg-[#334328] disabled:opacity-40"
                    >
                      Valider ma réponse
                    </Button>
                    <Button
                      onClick={completeLesson}
                      variant="secondary"
                      className="h-13 flex-1 rounded-full bg-[#e7bca5] font-black text-[#24140f] hover:bg-[#dfad92]"
                    >
                      {isLessonDone ? "Déjà compris" : "J’ai compris"}
                      <Check className="ml-2 h-4 w-4" />
                    </Button>
                  </div>
                </CardContent>
              </Card>
            </div>
          )}

          {view === "helper" && (
            <div>
              <button onClick={() => setView("home")} className="mb-6 flex items-center gap-2 text-sm font-black text-[#596446]">
                <ChevronLeft className="h-4 w-4" /> Retour
              </button>

              <Badge className="mb-5 rounded-full bg-[#e7bca5] px-4 py-2 text-[#24140f] hover:bg-[#e7bca5]">
                Situation réelle
              </Badge>
              <h2 className="text-6xl font-black leading-[0.9] tracking-[-0.075em] text-[#16130f]">Je dois choisir une bouteille.</h2>
              <p className="mt-5 text-lg font-semibold leading-8 text-[#60594f]">
                Choisis la situation. Muid te donne une piste simple, sans jouer au grand expert.
              </p>

              <div className="mt-6 grid gap-3 sm:grid-cols-2">
                {bottleSituations.map((item) => {
                  const Icon = item.icon;
                  const active = selectedSituation === item.id;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => setSelectedSituation(item.id)}
                      className={`rounded-3xl border p-4 text-left transition hover:-translate-y-0.5 ${
                        active ? "border-[#1f2a17] bg-[#1f2a17] text-white" : "border-black/10 bg-[#f7f3e9] text-[#16130f] hover:bg-[#f0eadf]"
                      }`}
                    >
                      <Icon className="mb-5 h-5 w-5" />
                      <div className="font-black">{item.label}</div>
                    </button>
                  );
                })}
              </div>

              <Card className="mt-4 rounded-3xl border-black/10 bg-[#171511] text-white shadow-none">
                <CardContent className="p-6">
                  <div className="text-xs font-black uppercase tracking-[0.18em] text-[#dfe7d3]">Conseil simple</div>
                  <p className="mt-3 text-xl font-semibold leading-8">{situation.advice}</p>
                  <div className="mt-6 rounded-3xl bg-white/8 p-4">
                    <div className="text-xs font-black uppercase tracking-[0.16em] text-[#dfe7d3]">À éviter</div>
                    <p className="mt-2 font-medium leading-7 text-white/75">{situation.avoid}</p>
                  </div>
                </CardContent>
              </Card>
            </div>
          )}

          {view === "archive" && (
            <div>
              <button onClick={() => setView("home")} className="mb-6 flex items-center gap-2 text-sm font-black text-[#596446]">
                <ChevronLeft className="h-4 w-4" /> Retour
              </button>

              <Badge className="mb-5 rounded-full bg-[#dfe7d3] px-4 py-2 text-[#1f2a17] hover:bg-[#dfe7d3]">
                Les bases
              </Badge>
              <h2 className="text-6xl font-black leading-[0.9] tracking-[-0.075em] text-[#16130f]">Revoir les notions.</h2>
              <p className="mt-5 text-lg font-semibold leading-8 text-[#60594f]">
                Tu peux revoir ce que tu as déjà compris, ou prendre un peu d’avance.
              </p>

              <div className="mt-6 grid gap-3">
                {lessons.map((item, index) => {
                  const done = doneLessons.includes(item.id);
                  return (
                    <button
                      key={item.id}
                      onClick={() => goToLesson(index)}
                      className="flex items-center justify-between rounded-3xl border border-black/10 bg-[#f7f3e9] p-4 text-left transition hover:bg-[#f0eadf]"
                    >
                      <div>
                        <div className="text-xs font-black uppercase tracking-[0.16em] text-[#596446]">Jour {item.id}</div>
                        <div className="mt-1 text-2xl font-black tracking-[-0.04em] text-[#16130f]">{item.title}</div>
                        <div className="mt-1 text-sm font-semibold text-[#6d675c]">{item.hook}</div>
                      </div>
                      <div className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-full ${done ? "bg-[#1f2a17] text-white" : "bg-[#dfe7d3] text-[#1f2a17]"}`}>
                        {done ? <Check className="h-5 w-5" /> : <ArrowRight className="h-5 w-5" />}
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>
          )}
        </motion.section>
      </section>
    </main>
  );
}
