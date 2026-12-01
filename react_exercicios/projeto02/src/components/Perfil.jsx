import profile_pic from '../assets/profile.png'

function Perfil(){
    return(
        <div>
            <img src={profile_pic} alt="profile pic" id='profile_pic' />
            <p>Aline da Silva</p>
            <p>Desenvolvedor Front-End</p>
            <p>São Paulo - SP</p>
            <p>HTML | CSS | JavaScript | React</p>
        </div>
    )
}

export default Perfil