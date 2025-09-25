import './index.css'
import { Header, HeroProfile } from "./Header";

function App() {
  return (
    <div className="container">
      <Header />

      <h1 className="title">Presiden & Wakil Presiden</h1>
      <div className="profile-list">
        <HeroProfile
          nama="Soekarno"
          lahir="6 Juni 1901"
          meninggal="21 Juni 1970"
          gambar="https://blue.kumparan.com/image/upload/fl_progressive,fl_lossy,c_fill,f_auto,q_auto:best,w_640/v1629103956/ruro8lifdnazz6rfnlhn.jpg"
        />
        <HeroProfile
          nama="Soeharto"
          lahir="8 Juni 1921"
          meninggal="27 Januari 2008"
          gambar="https://upload.wikimedia.org/wikipedia/commons/thumb/5/59/President_Suharto%2C_1993.jpg/250px-President_Suharto%2C_1993.jpg"
        />
        <HeroProfile
          nama="BJ Habibie"
          lahir="25 Juni 1936"
          meninggal="11 September 2019"
          gambar="https://upload.wikimedia.org/wikipedia/commons/2/2a/B._J._Habibie%2C_President_of_Indonesia_portrait.jpg  "
        />
        <HeroProfile
          nama="KH Abdurrahman Wahid"
          lahir="7 September 1940"
          meninggal="30 Desember 2009"
          gambar="https://upload.wikimedia.org/wikipedia/commons/thumb/9/9b/K.H._Abdurrahman_Wahid_with_presidental_decorations_%281999%29.jpg/250px-K.H._Abdurrahman_Wahid_with_presidental_decorations_%281999%29.jpg"
        />
        <HeroProfile
          nama="Mohammad Hatta"
          lahir="2 Mei 1889"
          meninggal="26 April 1959"
          gambar="https://upload.wikimedia.org/wikipedia/commons/3/3b/VP_Hatta.jpg"
        />
      </div>
      <footer className="footer">PEMIMPIN POLITIK</footer>
    </div>
  );
}

export default App;
