import defaultProfileImage from "../../assets/shrek.jpg"

const AdvisorsQuickCard = ({
  email,
  username,
  role,
  image
}) => {
  return(
    <div className="w-full max-w-md rounded-xl shadow-md overflow-hidden bg-white p-4">
      <img src={image ? image : defaultProfileImage} alt="Imagem do usuário" className="w-full h-32 object-contain" />
      <div className="w-full flex flex-col gap-4 justify-between items-center mt-2">
        <span className="p-1 rounded-sm bg-blue-100 text-category-engineering text-xs">
          {role}
        </span>
        <section className="w-full flex flex-row items-end justify-center gap-2">
          <p className="text-xl text-center text-text-primary">E-mail: </p>
          <p className="text-base text-center text-secondary">{email}</p>
        </section>
        <section className="w-full flex flex-row items-end justify-center gap-2">
          <p className="text-xl text-center text-text-primary">Username: </p>
          <p className="text-base text-center text-secondary">{username}</p>
        </section>
      </div>
    </div>
  );
}

export default AdvisorsQuickCard;