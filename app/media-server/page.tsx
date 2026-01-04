import AppCard from "../../components/AppCard";

export default function MediaServer() {
  return (
    <>
      <div className="text-center py-4">
        <h1
          className="text-6xl font-bold bg-linear-to-l from-blue-300 to-violet-800 inline-block 
        text-transparent bg-clip-text hover:scale-103 hover:font-extrabold transition-transform duration-300 p-1"
        >
          Manage your self-hosted media server
        </h1>
      </div>
      <AppCard />
    </>
  );
}
