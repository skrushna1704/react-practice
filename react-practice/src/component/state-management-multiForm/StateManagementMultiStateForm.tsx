import React, { useState } from "react";
import "./StateManagement.css";
import type { FormData, FormErrors } from "./stateManagement-fromValidataion";
import {validateStep} from "./stateManagement-fromValidataion"



const StateManagementMultiStateForm = () => {
  const [currentStep, setCurrentStep] = useState(1);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [formData, setFormData] = useState<FormData>({
    firstName: "",
    lastName: "",
    dateOfBirth: "",
    email: "",
    phone: "",
    address: "",
    username: "",
    password: "",
    confirmPassword: "",
    termsAccepted: false,
  });


  const [errors, setErrors] = useState<FormErrors>({});
  const totalSteps = 4;

  const updateFormData=(name:string,value:string|boolean)=>{
    setFormData((prevData)=>({...prevData,[name]:value}))
    if (errors[name]){
        setErrors((prevErrors)=>({...prevErrors,[name]:""}))
    }
  }

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value ,type} = e.target;
    const fieldValue=type==="checkbox" ? (e.target as HTMLInputElement).checked : value;    
    updateFormData(name,fieldValue)
  };

  const handleNext = () => {
    if(validateStep(currentStep,formData,setErrors)){
        setCurrentStep(prev=>prev+1);
    }
  };
  const handlePrevious = () => {
    if(currentStep>1){
        setCurrentStep(prev=>prev-1);
    }
  };    

  const handleSubmit=()=>{
    if(validateStep(currentStep,formData,setErrors)){
        setIsSubmitted(true);
        console.log("Form submitted successfully",formData)
        alert(`Form submitted successfully ${formData.firstName} ${formData.lastName}`)
    }
  }

  return (
    <div>
      <h1>State Management Multi State Form</h1>

      {/* Progress Bar */}
      <div>
        {Array.from({ length: totalSteps }, (_, index) => (
          <div
            key={index + 1}
            className={`step ${currentStep === index + 1 ? "active" : ""}`}
          >
            <span>{index + 1}</span>
          </div>
        ))}
      </div>

      {/* Form Content */}
      <div>
        {currentStep===1 && (
            <div className="form-step">
                <h2>Step 1: Personal Information</h2>
                <input type="text" name="firstName" placeholder="First Name" value={formData.firstName} onChange={handleInputChange} />
                <input type="text" name="lastName" placeholder="Last Name" value={formData.lastName} onChange={handleInputChange} />
                <input type="date" name="dateOfBirth" placeholder="Date of Birth" value={formData.dateOfBirth} onChange={handleInputChange} />
                {errors.firstName && <p className="error">{errors.firstName}</p>}
                {errors.lastName && <p className="error">{errors.lastName}</p>}
                {errors.dateOfBirth && <p className="error">{errors.dateOfBirth}</p>}
            </div>
        )}
        {currentStep===2 && (
            <div className="form-step ">
                <h2>Step 2: Contact Details</h2>
                <input type="email" name="email" placeholder="Email" value={formData.email} onChange={handleInputChange} />
                <input type="tel" name="phone" placeholder="Phone" value={formData.phone} onChange={handleInputChange} />
                <input type="text" name="address" placeholder="Address" value={formData.address} onChange={handleInputChange} />
                {errors.email && <p className="error">{errors.email}</p>}
                {errors.phone && <p className="error">{errors.phone}</p>}
                {errors.address && <p className="error">{errors.address}</p>}
            </div>
        )}
        {currentStep===3 && (
            <div className="form-step">
                <h2>Step 3: Account Setup</h2>
                <input type="text" name="username" placeholder="Username" value={formData.username} onChange={handleInputChange} />
                <input type="password" name="password" placeholder="Password" value={formData.password} onChange={handleInputChange} />
                <input type="password" name="confirmPassword" placeholder="Confirm Password" value={formData.confirmPassword} onChange={handleInputChange} />
                {errors.username && <p className="error">{errors.username}</p>}
                {errors.password && <p className="error">{errors.password}</p>}
                {errors.confirmPassword && <p className="error">{errors.confirmPassword}</p>}
            </div>
        )}
        {currentStep===4 && (
            <div className="form-step">
                <h2>Step 4: Review</h2>
                <input type="checkbox" name="termsAccepted" checked={formData.termsAccepted} onChange={handleInputChange} />
                <label htmlFor="termsAccepted">I accept the terms and conditions</label>
                {errors.termsAccepted && <p className="error">{errors.termsAccepted}</p>}
            </div>
        )}
      </div>

      {/* Navigation Buttons */}
      <div>
        <button onClick={handlePrevious} disabled={currentStep===1}>Previous</button>
        <button onClick={handleNext} disabled={currentStep===totalSteps}>Next</button>

        {currentStep===totalSteps && (
            <button onClick={handleSubmit}>Submit</button>
        )}
      </div>
    </div>
  );
};

export default StateManagementMultiStateForm;
