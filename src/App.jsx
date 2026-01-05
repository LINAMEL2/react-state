import React from "react";

class App extends React.Component {
  constructor(props) {
    super(props);
    this.state = {
      show: false,
      interval: 0,
      person: {
        fullName: "Lina Amel Hamichi",
        bio: "Développeur passionnée par React et JavaScript",
        imgSrc: "https://via.placeholder.com/150",
        profession: "Développeur Web"
      }
    };
  }

  toggleShow = () => {
    this.setState({ show: !this.state.show });
  };

  componentDidMount() {
    this.timer = setInterval(() => {
      this.setState({ interval: this.state.interval + 1 });
    }, 1000);
  }

  componentWillUnmount() {
    clearInterval(this.timer);
  }

  render() {
    const { show, person, interval } = this.state;
    return (
      <div className="min-h-screen flex flex-col items-center justify-center bg-gray-100 p-4">
        <button
          onClick={this.toggleShow}
          className="mb-6 px-6 py-3 bg-blue-500 text-white font-bold rounded-lg shadow-lg hover:bg-blue-600 transition duration-300"
        >
          {show ? "Cacher Profil" : "Afficher Profil"}
        </button>

        {show && (
          <div className="max-w-xs w-full bg-white rounded-xl shadow-xl p-6 flex flex-col items-center transform transition duration-300 hover:scale-105 hover:shadow-2xl hover:ring-4 hover:ring-blue-300">
            <img
              src={person.imgSrc}
              alt={person.fullName}
              className="w-32 h-32 rounded-full mb-4 object-cover"
            />
            <h2 className="text-2xl font-bold mb-2">{person.fullName}</h2>
            <p className="text-gray-700 mb-1"><strong>Bio:</strong> {person.bio}</p>
            <p className="text-gray-700 mb-1"><strong>Profession:</strong> {person.profession}</p>
          </div>
        )}

        <div className="mt-6 text-gray-800 text-lg">
          Temps écoulé depuis le montage : {interval} secondes
        </div>
      </div>
    );
  }
}

export default App;
