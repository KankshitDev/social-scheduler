import { StarIcon } from "lucide-react";

const testimonials = [
    {
        name: "Rohit Sharma",
        role: "Freelancer",
        avatar: "R",
        avatarBg: "from-red-400 to-pink-400",
        text: "Managing multiple client accounts used to be chaotic. Now I can plan, automate, and track everything in one place. It’s a game changer for freelancers.",
    },
    {
        name: "Aarav Mehta",
        role: "Digital Marketing Lead",
        avatar: "A",
        avatarBg: "from-violet-400 to-purple-500",
        text: "This platform completely streamlined our workflow. The AI suggestions actually match our brand tone, which is rare. We’ve increased engagement without increasing effort.",
    },
    {
        name: "Karan Patel",
        role: "YouTube Creator",
        avatar: "K",
        avatarBg: "from-sky-400 to-blue-500",
        text: "I used to spend hours thinking about captions. Now the AI generates ideas instantly, and I just tweak them. It’s boosted my consistency like crazy.",
    },
];

export default function Testimonials() {
    return (
        <section className="py-24 bg-slate-50">
            <div className="max-w-6xl mx-auto px-4 sm:px-6">
                <div className="text-center mb-14">
                    <div className="mb-6 inline-flex items-center gap-1.5 bg-red-500/10 border border-red-500/15 text-red-500 text-[11px] font-medium tracking-[0.06em] uppercase px-3.5 py-1.5 rounded-full">
                        <StarIcon className="size-3 " />
                        Testimonials
                    </div>
                    <h2 className="font-serif font-medium text-4xl sm:text-5xl leading-tight text-gray-900">
                        Loved by <span className="text-red-400 ">creators &amp; teams</span>
                    </h2>
                    <p className="mt-5 text-gray-500 max-w-md mx-auto">Join thousands of people who automate their social media with Scheduler.</p>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
                    {testimonials.map((t, i) => (
                        <div key={i} className="bg-white rounded-2xl border border-slate-100 hover:border-slate-200 hover:shadow-lg hover:shadow-slate-100 p-6 transition-all flex flex-col gap-4">
                            <p className="text-slate-600 text-sm leading-relaxed flex-1">"{t.text}"</p>
                            <div className="flex items-center gap-3 pt-2 border-t border-slate-100">
                                <div className={`size-9 rounded-full bg-linear-to-br ${t.avatarBg} flex items-center justify-center text-white text-sm font-bold shrink-0`}>{t.avatar}</div>
                                <div>
                                    <div className="text-sm font-medium text-slate-900">{t.name}</div>
                                    <div className="text-xs text-slate-400">{t.role}</div>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
