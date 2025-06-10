const TowerRules = () => {
  return (
    <div className="bg-white rounded-xl shadow-lg p-6 max-w-md border-2 border-indigo-100">
      <h2
        className="text-2xl font-bold font-super-comic text-indigo-700 mb-4 flex items-center"
        style={{
          textShadow: "0px 1px 0px #000",
          WebkitTextStrokeWidth: "0.5px",
          WebkitTextStrokeColor: "#FFF",
        }}
      >
        <svg
          xmlns="http://www.w3.org/2000/svg"
          className="h-6 w-6 mr-2"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
          />
        </svg>
        How to Play
      </h2>

      <div className="space-y-4">
        {/* Goal */}
        <div className="flex items-start">
          <div className="bg-green-100 p-2 rounded-lg mr-3">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="h-5 w-5 text-green-600"
              viewBox="0 0 20 20"
              fill="currentColor"
            >
              <path
                fillRule="evenodd"
                d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z"
                clipRule="evenodd"
              />
            </svg>
          </div>
          <div>
            <h3 className="font-bold text-gray-900">Goal</h3>
            <p className="text-gray-600">
              Get to the top of the tower to save Lola! Top winners of the week
              receive rewards!
            </p>
          </div>
        </div>

        {/* Dice */}
        <div className="flex items-start">
          <div className="bg-amber-100 p-2 rounded-lg mr-3">
            <span className="text-amber-600 font-bold">🎲</span>
          </div>
          <div>
            <h3 className="font-bold text-gray-900">Dice</h3>
            <p className="text-gray-600">Roll the dice to move up the tower</p>
          </div>
        </div>

        {/* Blue Portal */}
        <div className="flex items-start">
          <div className="bg-blue-100 p-2 rounded-lg mr-3">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="h-5 w-5 text-blue-600"
              viewBox="0 0 20 20"
              fill="currentColor"
            >
              <path
                fillRule="evenodd"
                d="M5.293 9.707a1 1 0 010-1.414l4-4a1 1 0 011.414 0l4 4a1 1 0 01-1.414 1.414L11 7.414V15a1 1 0 11-2 0V7.414L6.707 9.707a1 1 0 01-1.414 0z"
                clipRule="evenodd"
              />
            </svg>
          </div>
          <div>
            <h3 className="font-bold text-gray-900">Blue Portal</h3>
            <p className="text-gray-600">
              Land on a blue portal and get teleported up!
            </p>
          </div>
        </div>

        {/* Red Portal */}
        <div className="flex items-start">
          <div className="bg-red-100 p-2 rounded-lg mr-3">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="h-5 w-5 text-red-600"
              viewBox="0 0 20 20"
              fill="currentColor"
            >
              <path
                fillRule="evenodd"
                d="M14.707 10.293a1 1 0 010 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 111.414-1.414L9 12.586V5a1 1 0 012 0v7.586l2.293-2.293a1 1 0 011.414 0z"
                clipRule="evenodd"
              />
            </svg>
          </div>
          <div>
            <h3 className="font-bold text-gray-900">Red Portal</h3>
            <p className="text-gray-600">
              Land on a red portal and you'll move back down :(
            </p>
          </div>
        </div>

        {/* Quests */}
        <div className="flex items-start">
          <div className="bg-purple-100 p-2 rounded-lg mr-3">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="h-5 w-5 text-purple-600"
              viewBox="0 0 20 20"
              fill="currentColor"
            >
              <path d="M9 4.804A7.968 7.968 0 005.5 4c-1.255 0-2.443.29-3.5.804v10A7.969 7.969 0 015.5 14c1.669 0 3.218.51 4.5 1.385A7.962 7.962 0 0114.5 14c1.255 0 2.443.29 3.5.804v-10A7.968 7.968 0 0014.5 4c-1.255 0-2.443.29-3.5.804V12a1 1 0 11-2 0V4.804z" />
            </svg>
          </div>
          <div>
            <h3 className="font-bold text-gray-900">Quests</h3>
            <p className="text-gray-600">
              Complete quests to get more dice rolls!
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default TowerRules;
