import Button from "./Button";
import IconList from "./IconList";

export default function Hero() {
  return (
    <div className="relative h-dvh text-primary text-center container mx-auto" id="home">
      <div className="w-full absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2">
        <h1 className="text-6xl lg:text-8xl font-semibold">UI & UX Designer</h1>
        <p className="mt-4 mb-6 lg:mt-4 lg:mb-6">
          Trabalho com desenvolvimento front-end, transformo ideias em experiências digitais impactantes.
        </p>
        <Button useOptions={true} />
      </div>
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2">
        <div className="flex gap-4 cursor-pointer">
          <IconList />
        </div>
      </div>
    </div>
  );
}
