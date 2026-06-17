import {PropTypes} from 'prop-types'

function Card(props){
    console.log(props.isEmployed)

    return (
        <div className="card">
           <img src={props.src} />
           <h2>Mr. {props.name}</h2>
           <p>Age: {props.age}</p>
           <p>Employed: {props.isEmployed ? "yes" : "no"} </p>
        </div>
    );
}

Card.PropTypes = {
    name : PropTypes.string,
    age : PropTypes.number,
    isEmployed : PropTypes.bool,
}
Card.defaultProps = {
    name : "Guset",
    age : 18,
    isEmployed : false
}


export default Card