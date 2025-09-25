function Header(){
    return(

        <>
            <h1 className="Judul">tokoh-tokoh politik indonesia</h1>
        </>
    )
}

function HeroProfile({ nama, lahir, meninggal, gambar }) {
  return (
    <div className="card">
      <img src={gambar} alt={nama} className="profile-img" />
      <h3>{nama}</h3>
      <p>Lahir : {lahir}</p>
      <p>Meninggal : {meninggal}</p>
    </div>
  );
}

export { Header, HeroProfile };