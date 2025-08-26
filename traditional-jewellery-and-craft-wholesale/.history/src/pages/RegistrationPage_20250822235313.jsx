import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';

const RegistrationPage = () => {
    const navigate = useNavigate();

    // Form fields' state variables
    const [firstName, setFirstName] = useState('');
    const [lastName, setLastName] = useState('');
    const [email, setEmail] = useState('');
    const [mobile, setMobile] = useState('');
    const [subject, setSubject] = useState('');
    const [message, setMessage] = useState('');
    const [selectedFile, setSelectedFile] = useState(null);
    const [fileName, setFileName] = useState('No file chosen');
    const [isRobot, setIsRobot] = useState(false);

    // State to store validation errors
    const [errors, setErrors] = useState({});

    // Form validation function
    const validateForm = () => {
        let newErrors = {};
        let isValid = true;

        if (!firstName.trim()) {
            newErrors.firstName = 'First name is required.';
            isValid = false;
        }
        if (!lastName.trim()) {
            newErrors.lastName = 'Last name is required.';
            isValid = false;
        }

        // Email validation
        if (!email.trim()) {
            newErrors.email = 'Email is required.';
            isValid = false;
        } else if (!/\S+@\S+\.\S+/.test(email)) { // Basic email format validation
            newErrors.email = 'Please enter a valid email format.';
            isValid = false;
        }

        // Mobile number validation (only if entered and if it's not empty)
        if (mobile.trim() && !/^\d{10}$/.test(mobile)) { // Checks if not empty AND not 10 digits
            newErrors.mobile = 'Please enter a valid 10-digit mobile number.';
            isValid = false;
        } else if (!mobile.trim()) {
            // If mobile is required, uncomment this:
            // newErrors.mobile = 'Mobile number is required.';
            // isValid = false;
        }


        if (!isRobot) {
            newErrors.isRobot = 'Please confirm that you are not a robot.';
            isValid = false;
        }

        setErrors(newErrors);
        return isValid;
    };

    // Universal change handler for form inputs
    const handleChange = (e) => {
        const { name, value, type, checked, files } = e.target;

        // Clear error message for the specific input when user starts typing/changing it
        if (errors[name]) {
            setErrors(prevErrors => {
                const updatedErrors = { ...prevErrors };
                delete updatedErrors[name];
                return updatedErrors;
            });
        }

        if (name === "file-upload") {
            const file = files[0];
            setSelectedFile(file);
            setFileName(file ? file.name : 'No file chosen');
        } else if (type === "radio") {
            setIsRobot(checked);
        } else {
            switch (name) {
                case 'firstName':
                    setFirstName(value);
                    break;
                case 'lastName':
                    setLastName(value);
                    break;
                case 'email':
                    setEmail(value);
                    break;
                case 'mobile':
                    setMobile(value);
                    break;
                case 'subject':
                    setSubject(value);
                    break;
                case 'message':
                    setMessage(value);
                    break;
                default:
                    break;
            }
        }
    };

    // Form submission handler
    const handleSubmit = (e) => {
        e.preventDefault();

        // Perform validation first
        const formIsValid = validateForm();

        // Check if all fields (excluding optional file and message) are completely empty initially for a specific alert
        const allFieldsEmpty = !firstName.trim() && !lastName.trim() && !email.trim() && !mobile.trim() && !subject.trim() && !message.trim() && !isRobot && !selectedFile;

        if (allFieldsEmpty) {
            alert('Please fill in some details before submitting.'); // More general alert for completely empty form
            return; // Stop submission
        }


        if (formIsValid) {
            const formData = {
                firstName,
                lastName,
                email,
                mobile,
                subject,
                message,
                fileName: selectedFile ? selectedFile.name : 'N/A',
                isRobot,
                timestamp: new Date().toLocaleString() // Record submission time
            };

            // Save data to Local Storage (for this frontend-only demo)
            localStorage.setItem('registrationFormData', JSON.stringify(formData));

            // Show custom success alert
            alert('Thank you for your registration! We will review your details and get back to you soon.');

            // Redirect to homepage after the alert is dismissed
            navigate('/');

            // Reset form fields (optional, as we're redirecting immediately)
            setFirstName('');
            setLastName('');
            setEmail('');
            setMobile('');
            setSubject('');
            setMessage('');
            setSelectedFile(null);
            setFileName('No file chosen');
            setIsRobot(false);

        } else {
            // Show a general error alert if validation fails, directing user to highlighted fields
            alert('Please correct the errors in the highlighted fields before submitting.');
        }
    };

    return (
        <>
            <Navbar />
            <div className="registration-page-container">
                <h1 className="registration-heading">Tell us about you...</h1>
                <div className="registration-form-wrapper">
                    <form className="registration-form" onSubmit={handleSubmit}>
                        <div className="form-row">
                            {/* First Name Input */}
                            <div className="input-group">
                                <input
                                    type="text"
                                    placeholder="First Name"
                                    className={`form-input ${errors.firstName ? 'input-error' : ''}`}
                                    name="firstName"
                                    value={firstName}
                                    onChange={handleChange}
                                />
                                {errors.firstName && <span className="error-message">{errors.firstName}</span>}
                            </div>
                            {/* Last Name Input */}
                            <div className="input-group">
                                <input
                                    type="text"
                                    placeholder="Last Name"
                                    className={`form-input ${errors.lastName ? 'input-error' : ''}`}
                                    name="lastName"
                                    value={lastName}
                                    onChange={handleChange}
                                />
                                {errors.lastName && <span className="error-message">{errors.lastName}</span>}
                            </div>
                        </div>
                        {/* Email Input */}
                        <div className="input-group">
                            <input
                                type="email"
                                placeholder="Email"
                                className={`form-input full-width ${errors.email ? 'input-error' : ''}`}
                                name="email"
                                value={email}
                                onChange={handleChange}
                            />
                            {errors.email && <span className="error-message">{errors.email}</span>}
                        </div>
                        {/* Mobile Input */}
                        <div className="input-group">
                            <input
                                type="text"
                                placeholder="Mobile"
                                className={`form-input full-width ${errors.mobile ? 'input-error' : ''}`}
                                name="mobile"
                                value={mobile}
                                onChange={handleChange}
                            />
                            {errors.mobile && <span className="error-message">{errors.mobile}</span>}
                        </div>
                        {/* Subject Input */}
                        <div className="input-group">
                            <input
                                type="text"
                                placeholder="Subject"
                                className="form-input full-width"
                                name="subject"
                                value={subject}
                                onChange={handleChange}
                            />
                            {/* Subject is not strictly required, so no error message here by default */}
                        </div>
                        {/* Message Textarea */}
                        <div className="input-group">
                            <textarea
                                placeholder="Message"
                                className="form-textarea full-width"
                                name="message"
                                value={message}
                                onChange={handleChange}
                            ></textarea>
                            {/* Message is not strictly required, so no error message here by default */}
                        </div>

                        {/* Attachments Section */}
                        <div className="form-attachments">
                            <p className="attachments-label">Attachments if any</p>
                            <div className="file-input-wrapper">
                                <label htmlFor="file-upload" className="choose-file-button">Choose File</label>
                                <input
                                    id="file-upload"
                                    type="file"
                                    className="hidden-file-input"
                                    name="file-upload"
                                    onChange={handleChange}
                                />
                                <span className="file-chosen-text">{fileName}</span>
                            </div>
                        </div>

                        {/* Robot Check Section */}
                        <div className="form-robot-check">
                            <input
                                type="radio"
                                id="not-robot"
                                name="isRobot" // Changed name to 'isRobot' for better state management
                                className={`radio-input ${errors.isRobot ? 'input-error' : ''}`}
                                checked={isRobot}
                                onChange={handleChange}
                            />
                            <label htmlFor="not-robot" className="radio-label">I am not a robot.</label>
                            {errors.isRobot && <span className="error-message">{errors.isRobot}</span>}
                        </div>

                        <button type="submit" className="submit-button">Submit</button>
                    </form>
                </div>
            </div>
            <Footer />
        </>
    );
};

export default RegistrationPage;