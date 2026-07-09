import Button from "../Button/Button";
import TextBox from "../TextBox/TextBox";
import TextField from "../TextField/TextField";
import './Form.css'
const Form = () => {
  return (
    <div className="form-container">
      <TextField label="Full Name"/>
      <TextField label="E-mail"/>
      <TextBox value="Your message"/>
      <Button label="SEND IT" type="submit"/>
    </div>
  )
}

export default Form
