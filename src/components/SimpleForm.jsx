import { useEffect, useState, useRef } from 'react';
import { Message } from './Message';


export const SimpleForm = () => {

    const [formState, setFormState] = useState({        
        matricula: 'A01198887',
        name: 'Mariel',
        apellidos: 'González Grunspan',
        edad: 21,
        universidad: "Tec de Monterrey",
        carrera: "ITC"
    });

    const {  matricula, name, apellidos, edad, universidad, carrera } = formState;
    const [submittedData, setSubmittedData] = useState(null);
    const matriculaRef = useRef();

    const onInputChange = ({ target }) => {
        const { name, value } = target;
        setFormState({...formState, [ name ]: value
        });
    }

    const onSubmit = (event) => {
    event.preventDefault();
    setSubmittedData(formState);
};

    useEffect(() => {
    matriculaRef.current.focus();
    }, []);

    useEffect( () => {
        // console.log('formState changed!');
    }, [formState]);

    useEffect( () => {
        // console.log('email changed!');
    }, [ name ]);

    return (
        <div className="contact-us">
            <form onSubmit={onSubmit}>
    <>
        <h1>Formulario </h1><hr />

        <input 
        ref={matriculaRef}
        placeholder="Matricula" 
        name="matricula"
        value={ matricula }
        onChange={ onInputChange }
        />

        <input placeholder="Name" name="name"
        value={ name }
        onChange={ onInputChange }
        />

         <input placeholder="Apellidos" name="apellidos"
        value={ apellidos }
        onChange={ onInputChange }
        />

         <input type="number" placeholder="Edad" name="edad"
        value={ edad }
        onChange={ onInputChange }
        />
        
         <input placeholder="Universidad" name="universidad"
        value={ universidad }
        onChange={ onInputChange }
        />

         <input placeholder="Carrera" name="carrera"
        value={ carrera }
        onChange={ onInputChange }
        />

        <button type="submit"> ENVIAR</button>

        {
            submittedData && (
                <div style={{ marginTop: '20px' }}>
                    <h2>Datos enviados:</h2>
                    <p>Matricula: {submittedData.matricula}</p>
                    <p>Nombre: {submittedData.name}</p>
                    <p>Apellidos: {submittedData.apellidos}</p>
                    <p>Edad: {submittedData.edad}</p>
                    <p>Universidad: {submittedData.universidad}</p>
                    <p>Carrera: {submittedData.carrera}</p>
                </div>
            )
        }

        {
        (matricula === 'secret' ) && <Message />
        }
    </>
    </form>
    </div>
    
    )
}