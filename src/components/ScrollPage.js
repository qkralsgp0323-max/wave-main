import {Link} from "react-router-dom";


const ScrollPage = ({id, title, desc, imgName}) => {
    return (
        <div className="page">
            <div className="left">
                <div className="top">
                    <p>{desc}</p>
                    <p><Link to="">자세히 보기→</Link></p>
                </div>
                <div className="bottom">
                    <p>0{id}</p>
                    <h2>{title}</h2>
                </div>
            </div>
            <img src={require(`../assets/img/${imgName}`)} alt={imgName}/>
        </div>
    )
}

export default ScrollPage 