const Rules = () => {
  return (
    <div className="max-w-3xl mx-auto p-6 bg-blue-50 rounded-2xl border-2  shadow-lg overflow-y-auto h-[620px]">
      <h2
        className="text-2xl font-bold font-super-comic text-center mb-8"
        style={{
          textShadow: "0px 1px 0px #000",
          WebkitTextStrokeWidth: "1px",
          WebkitTextStrokeColor: "#FFF",
        }}
      >
        🎮 How to Play
      </h2>

      {/* Quests Section */}
      <div className="mb-10">
        <h3
          className="text-xl font-bold font-super-comic mb-4 flex items-center"
          style={{
            textShadow: "0px 1px 0px #000",
            WebkitTextStrokeWidth: "0.1px",
            WebkitTextStrokeColor: "#FFF",
          }}
        >
          <span className="mr-2 text-2xl">📜</span> Quest System
        </h3>
        <div className="grid md:grid-cols-2 gap-6">
          <div className=" p-5 rounded-xl border-2 border-blue-300">
            <h4 className="font-bold text-blue-800 mb-2 flex items-center">
              <span className="mr-2">⚡</span> Instant Quests
            </h4>
            <p className="text-blue-900">
              Spend <span className="text-green-400 font-bold">Energy</span> for
              immediate rewards! Quick completion with higher risk - you might
              get lucky and get a big reward or you might fumble and end up with
              scraps!
            </p>
          </div>

          <div className="p-5 rounded-xl border-2 border-blue-300">
            <h4 className="font-bold text-blue-800 mb-2 flex items-center">
              <span className="mr-2">⏳</span> Timed Quests
            </h4>
            <p className="text-blue-900">
              Invest <span className="text-purple-600 font-bold">Focus</span>{" "}
              for larger payouts. Takes real-world time to complete but offers
              valuable rewards!
            </p>
          </div>
        </div>
      </div>

      {/* Leveling & Stats System */}
      <h3
        className="text-xl font-bold mb-4 flex items-center font-super-comic"
        style={{
          textShadow: "0px 1px 0px #000",
          WebkitTextStrokeWidth: "0.1px",
          WebkitTextStrokeColor: "#FFF",
        }}
      >
        <span className="mr-2 text-2xl">🌟</span> Level Up & Stats
      </h3>
      <div className="mb-10  p-6 rounded-xl border-2 border-blue-300">
        <p className="text-blue-900 mb-4">
          Earn <span className="text-yellow-500 font-bold">XP</span> by
          completing quests. Each level up grants you
          <span className="text-blue-700 font-bold"> 4 stat points</span> to
          allocate:
        </p>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <div className="text-center bg-blue-100 p-3 rounded-lg border border-blue-200">
            <div className="text-2xl mb-1">🍬</div>
            <h4 className="font-bold text-blue-800">Sweet</h4>
          </div>
          <div className="text-center bg-yellow-100 p-3 rounded-lg border border-yellow-200">
            <div className="text-2xl mb-1">🧂</div>
            <h4 className="font-bold text-blue-800">Salt</h4>
          </div>
          <div className="text-center bg-red-100 p-3 rounded-lg border border-red-200">
            <div className="text-2xl mb-1">🌶️</div>
            <h4 className="font-bold text-blue-800">Spicy</h4>
          </div>
          <div className="text-center bg-green-100 p-3 rounded-lg border border-green-200">
            <div className="text-2xl mb-1">🍋</div>
            <h4 className="font-bold text-blue-800">Sour</h4>
          </div>
        </div>

        <p className="text-blue-900 mt-4">
          <span className="font-bold text-blue-700">Higher level quests</span>{" "}
          require specific stat minimums - choose wisely to unlock the best
          rewards!
        </p>
      </div>

      {/* Tower Challenge */}
      <h3
        className="text-xl font-bold mb-4 flex items-center font-super-comic"
        style={{
          textShadow: "0px 1px 0px #000",
          WebkitTextStrokeWidth: "0.1px",
          WebkitTextStrokeColor: "#FFF",
        }}
      >
        <span className="mr-2 text-2xl">🏰</span> Weekly Tower Challenge
      </h3>
      <div className="mb-10 p-6 rounded-xl border-2 border-blue-300">
        <p className="text-blue-900 mb-3">
          Compete against other players each week for exclusive rewards!
        </p>
        <ul className="list-disc pl-5 space-y-2 text-blue-900">
          <li>
            Earn <span className="text-blue-700 font-bold">dice rolls</span> by
            completing quests
          </li>
          <li>
            Roll dice to climb the tower (or fall back with unlucky rolls)
          </li>
          <li>
            Top players earn special{" "}
            <span className="text-blue-700 font-bold">weekly prizes</span>
          </li>
        </ul>
      </div>

      {/* Resources */}
      {/* <div>
        <h3 className="text-xl font-bold text-blue-700 mb-4 flex items-center">
          <span className="mr-2 text-2xl">💎</span> Game Resources
        </h3>
        <div className="grid grid-cols-3 gap-4">
          <div className="text-center bg-gradient-to-b from-yellow-100 to-yellow-200 p-4 rounded-xl border border-yellow-300">
            <div className="text-2xl mb-2">🪙</div>
            <h4 className="font-bold text-blue-800">GOLD</h4>
            <p className="text-xs text-blue-700 mt-1">Main currency</p>
          </div>
          <div className="text-center bg-gradient-to-b from-blue-100 to-blue-200 p-4 rounded-xl border border-blue-300">
            <div className="text-2xl mb-2">⚡</div>
            <h4 className="font-bold text-blue-800">Energy/Focus</h4>
            <p className="text-xs text-blue-700 mt-1">Quest fuel</p>
          </div>
          <div className="text-center bg-gradient-to-b from-blue-200 to-blue-300 p-4 rounded-xl border border-blue-400">
            <div className="text-2xl mb-2">💎</div>
            <h4 className="font-bold text-blue-800">SUI</h4>
            <p className="text-xs text-blue-700 mt-1">Premium currency</p>
          </div>
        </div>
      </div> */}
    </div>
  );
};

export default Rules;
