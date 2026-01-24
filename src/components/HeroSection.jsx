import { ArrowDown, Trophy, Users, Shield, Zap } from "lucide-react";

export const HeroSection = () => {
    const features = [
        {
            title: "Results",
            desc: "View detailed results from every Grand Prix.",
            icon: Trophy,
            link: "/results",
        },
        {
            title: "Drivers",
            desc: "Explore statistics and profiles of all drivers.",
            icon: Users,
            link: "/drivers",
        },
        {
            title: "Teams",
            desc: "Check constructor data and team histories.",
            icon: Shield,
            link: "/teams",
        },
        {
            title: "Simulator",
            desc: "Our AI predictor for upcoming races.",
            icon: Zap,
            link: "/simulator",
        },
    ];

    return (
        <section 
            id="hero" 
            // pt-48 provides massive space from the Navbar
            className="relative min-h-screen flex flex-col items-center justify-start px-4 pt-48 pb-32"
        >
            <div className="container max-w-5xl mx-auto text-center z-10">
                {/* Heading Section */}
                <div className="mb-24 space-y-6">
                    <h1 className="text-4xl md:text-6xl font-extrabold tracking-tight leading-tight">
                        <span className="block opacity-0 animate-fade-in"> 
                            Data Driven
                        </span>
                        <span className="block text-primary opacity-0 animate-fade-in-delay-1"> 
                            F1 Simulator
                        </span>                   
                    </h1>

                    <p className="text-base md:text-lg text-muted-foreground max-w-xl mx-auto opacity-0 animate-fade-in-delay-3">
                        Check information about your favorite drivers and teams, and simulate races based on historical data.
                    </p>

                </div>

                {/* Feature Cards restored and centered */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 opacity-0 animate-fade-in-delay-4">
                    {features.map((feature, index) => (
                        <a 
                            key={index}
                            href={feature.link}
                            className="group relative p-6 bg-zinc-900/50 border border-white/10 rounded-xl transition-all duration-300 hover:-translate-y-2 hover:border-primary/50 flex flex-col items-center text-center"
                        >
                            {/* Glow Effect */}
                            <div className="absolute inset-0 -z-10 bg-primary/20 blur-xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-xl" />
                            
                            <div className="p-3 bg-zinc-800 rounded-lg group-hover:text-primary transition-colors mb-4">
                                <feature.icon className="h-6 w-6" />
                            </div>
                            <h3 className="text-lg font-bold mb-2">{feature.title}</h3>
                            <p className="text-xs text-muted-foreground">{feature.desc}</p>
                        </a>
                    ))}
                </div>
            </div>

            {/* Scroll Indicator - pushed down with more space */}
            <div className="mt-auto pt-20 pb-10 flex flex-col items-center animate-bounce">
                <span className="text-xs text-muted-foreground mb-2 uppercase tracking-widest">
                    Scroll
                </span>
                <ArrowDown className="h-5 w-5 text-primary" />
            </div>
        </section>
    );
};