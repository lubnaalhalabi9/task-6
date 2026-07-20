import type { HeroProps } from "../interfaces"

const Hero = ({ title }: HeroProps) => {
    return (
        <>
            <div className="text-center">
                <p className="border-t border-b text-[70px] md:text-[160px] lg:text-[250px] font-bold">
                    {title}
                </p>
          </div>
        </>
    )
}

export default Hero
