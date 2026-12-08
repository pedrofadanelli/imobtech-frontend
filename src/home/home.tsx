import HeroSection from "@/components/shadcn-studio/blocks/hero-section-41/hero-section-41"

export default function Home() {
  return (
    <main>
      <HeroSection menudata={[
        {
          id: 1,
          img: "https://via.placeholder.com/150",
          imgAlt: "Imagem 1",
          userAvatar: "https://via.placeholder.com/150",
          userComment: "Comentário 1",
        },
      ]} />
    </main>
  )
}   