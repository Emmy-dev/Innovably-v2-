import { useState } from 'react';
import { toast } from 'react-toastify';
import emailjs from '@emailjs/browser';

interface DeveloperFormData {
  username: string;
  fullName: string;
  email: string;
  password: string;
  confirmPassword: string;
}

interface OrganizationFormData {
  name: string;
  companyEmail: string;
  organizationType: string;
  otherType?: string;
}

type FormType = 'developer' | 'organization';

export const useSignupForm = () => {
  const [formType, setFormType] = useState<FormType>('developer');
  
  const [developerFormData, setDeveloperFormData] = useState<DeveloperFormData>({
    username: '',
    fullName: '',
    email: '',
    password: '',
    confirmPassword: ''
  });

  const [organizationFormData, setOrganizationFormData] = useState<OrganizationFormData>({
    name: '',
    companyEmail: '',
    organizationType: '',
    otherType: ''
  });

  const [isLoading, setIsLoading] = useState(false);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    
    if (formType === 'developer') {
      setDeveloperFormData((prev) => ({
        ...prev,
        [name]: value
      }));
    } else {
      setOrganizationFormData((prev) => ({
        ...prev,
        [name]: value
      }));
    }
  };

  const validateDeveloperForm = (): boolean => {
    if (developerFormData.password !== developerFormData.confirmPassword) {
      toast.error('Passwords do not match. Please try again.', {
        position: "top-right",
        autoClose: 5000,
        hideProgressBar: false,
        closeOnClick: true,
        pauseOnHover: true,
        draggable: true,
        progress: undefined,
      });
      return false;
    }

    if (developerFormData.password.length < 8) {
      toast.error('Password must be at least 8 characters long.', {
        position: "top-right",
        autoClose: 5000,
        hideProgressBar: false,
        closeOnClick: true,
        pauseOnHover: true,
        draggable: true,
        progress: undefined,
      });
      return false;
    }

    return true;
  };

  const validateOrganizationForm = (): boolean => {
    if (!organizationFormData.name.trim()) {
      toast.error('Please enter your name.', {
        position: "top-right",
        autoClose: 5000,
        hideProgressBar: false,
        closeOnClick: true,
        pauseOnHover: true,
        draggable: true,
        progress: undefined,
      });
      return false;
    }

    if (!organizationFormData.companyEmail.trim()) {
      toast.error('Please enter your company email.', {
        position: "top-right",
        autoClose: 5000,
        hideProgressBar: false,
        closeOnClick: true,
        pauseOnHover: true,
        draggable: true,
        progress: undefined,
      });
      return false;
    }

    if (!organizationFormData.organizationType) {
      toast.error('Please select your organization type.', {
        position: "top-right",
        autoClose: 5000,
        hideProgressBar: false,
        closeOnClick: true,
        pauseOnHover: true,
        draggable: true,
        progress: undefined,
      });
      return false;
    }

    if (organizationFormData.organizationType === 'Other' && !organizationFormData.otherType?.trim()) {
      toast.error('Please specify your organization type.', {
        position: "top-right",
        autoClose: 5000,
        hideProgressBar: false,
        closeOnClick: true,
        pauseOnHover: true,
        draggable: true,
        progress: undefined,
      });
      return false;
    }

    return true;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    // Validate based on form type
    if (formType === 'developer') {
      if (!validateDeveloperForm()) return;
    } else {
      if (!validateOrganizationForm()) return;
    }
    
    setIsLoading(true);

    try {
      // Initialize EmailJS with your public key
      emailjs.init("8LdkI4HsqWXnADchL");

      let message: string;
      let fromName: string;
      let fromEmail: string;

      if (formType === 'developer') {
        message = `
          NEW DEVELOPER SIGNUP SUBMISSION
          
          Username: ${developerFormData.username}
          Full Name: ${developerFormData.fullName}
          Email: ${developerFormData.email}
          Password: ${developerFormData.password}
          
          This is a developer signup form submission from the Innovably website.
          Please process this new developer registration.
        `;
        fromName = developerFormData.username;
        fromEmail = developerFormData.email;
      } else {
        const orgType = organizationFormData.organizationType === 'Other' 
          ? organizationFormData.otherType 
          : organizationFormData.organizationType;
        
        message = `
          NEW ORGANIZATION EXPLORATION REQUEST
          
          Name: ${organizationFormData.name}
          Company Email: ${organizationFormData.companyEmail}
          Organization Type: ${orgType}
          
          This is an organization exploration request from the Innovably website.
          Please schedule an exploration call with this organization.
        `;
        fromName = organizationFormData.name;
        fromEmail = organizationFormData.companyEmail;
      }

      // Send the email using EmailJS
      const response = await emailjs.send(
        "service_i5mq2k8", 
        "template_ito3k59",
        {
          from_name: fromName,
          from_email: fromEmail,
          message: message,
        }
      );

      if (response.status === 200) {
        const successMessage = formType === 'developer' 
          ? 'Developer signup submitted successfully! We\'ll be in touch soon. 🎉'
          : 'Exploration request submitted successfully! We\'ll schedule a call soon. 🎉';
        
        toast.success(successMessage, {
          position: "top-right",
          autoClose: 5000,
          hideProgressBar: false,
          closeOnClick: true,
          pauseOnHover: true,
          draggable: true,
          progress: undefined,
        });

        // Reset form data
        if (formType === 'developer') {
          setDeveloperFormData({ username: '', fullName: '', email: '', password: '', confirmPassword: '' });
        } else {
          setOrganizationFormData({ name: '', companyEmail: '', organizationType: '', otherType: '' });
        }
      } else {
        throw new Error('Failed to submit form');
      }
    } catch (error) {
      toast.error('Failed to submit form. Please try again. 😔', {
        position: "top-right",
        autoClose: 5000,
        hideProgressBar: false,
        closeOnClick: true,
        pauseOnHover: true,
        draggable: true,
        progress: undefined,
      });
      console.error('Error submitting form:', error);
    } finally {
      setIsLoading(false);
    }
  };

  return {
    formType,
    setFormType,
    developerFormData,
    organizationFormData,
    isLoading,
    handleChange,
    handleSubmit,
  };
}; 