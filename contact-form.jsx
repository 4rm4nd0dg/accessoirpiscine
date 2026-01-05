class ContactForm extends React.Component {
  constructor(props) {
    super(props);
    this.state = {
      name: '',
      email: '',
      phone: '',
      subject: '',
      message: '',
      isSubmitting: false,
      submitStatus: null,
      errors: {}
    };
  }

  handleChange = (e) => {
    const { name, value } = e.target;
    this.setState({ [name]: value });
    
    // Effacer l'erreur quand l'utilisateur commence à taper
    if (this.state.errors[name]) {
      this.setState(prevState => ({
        errors: { ...prevState.errors, [name]: '' }
      }));
    }
  };

  validateForm = () => {
    const { name, email, message } = this.state;
    const errors = {};
    let isValid = true;

    if (!name.trim()) {
      errors.name = 'Le nom est requis';
      isValid = false;
    }

    if (!email) {
      errors.email = 'L\'email est requis';
      isValid = false;
    } else if (!/\S+@\S+\.\S+/.test(email)) {
      errors.email = 'Veuillez entrer un email valide';
      isValid = false;
    }

    if (!message.trim()) {
      errors.message = 'Le message est requis';
      isValid = false;
    }

    this.setState({ errors });
    return isValid;
  };

  handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!this.validateForm()) {
      return;
    }

    this.setState({ isSubmitting: true, submitStatus: null });

    try {
      // Simulation d'envoi de formulaire
      await new Promise(resolve => setTimeout(resolve, 1500));
      
      // Réinitialiser le formulaire après soumission réussie
      this.setState({
        name: '',
        email: '',
        phone: '',
        subject: '',
        message: '',
        isSubmitting: false,
        submitStatus: 'success',
        errors: {}
      });
      
      // Cacher le message de succès après 5 secondes
      setTimeout(() => {
        this.setState({ submitStatus: null });
      }, 5000);
      
    } catch (error) {
      this.setState({
        isSubmitting: false,
        submitStatus: 'error'
      });
    }
  };

  render() {
    const { name, email, phone, subject, message, isSubmitting, submitStatus, errors } = this.state;

    return (
      <form onSubmit={this.handleSubmit} className="contact-form" noValidate>
        <div className="form-group">
          <label htmlFor="name">Nom complet *</label>
          <input
            type="text"
            id="name"
            name="name"
            value={name}
            onChange={this.handleChange}
            className={errors.name ? 'error' : ''}
            placeholder="Votre nom"
          />
          {errors.name && <span className="error-message">{errors.name}</span>}
        </div>

        <div className="form-group">
          <label htmlFor="email">Email *</label>
          <input
            type="email"
            id="email"
            name="email"
            value={email}
            onChange={this.handleChange}
            className={errors.email ? 'error' : ''}
            placeholder="votre@email.com"
          />
          {errors.email && <span className="error-message">{errors.email}</span>}
        </div>

        <div className="form-group">
          <label htmlFor="phone">Téléphone</label>
          <input
            type="tel"
            id="phone"
            name="phone"
            value={phone}
            onChange={this.handleChange}
            placeholder="Votre numéro de téléphone"
          />
        </div>

        <div className="form-group">
          <label htmlFor="subject">Sujet</label>
          <select
            id="subject"
            name="subject"
            value={subject}
            onChange={this.handleChange}
          >
            <option value="">Sélectionnez un sujet</option>
            <option value="devis">Demande de devis</option>
            <option value="renseignement">Renseignement</option>
            <option value="sav">Service après-vente</option>
            <option value="autre">Autre</option>
          </select>
        </div>

        <div className="form-group">
          <label htmlFor="message">Message *</label>
          <textarea
            id="message"
            name="message"
            value={message}
            onChange={this.handleChange}
            className={errors.message ? 'error' : ''}
            rows="5"
            placeholder="Votre message..."
          ></textarea>
          {errors.message && <span className="error-message">{errors.message}</span>}
        </div>

        <div className="form-actions">
          <button
            type="submit"
            className={`btn primary ${isSubmitting ? 'loading' : ''}`}
            disabled={isSubmitting}
          >
            {isSubmitting ? (
              <>
                <i className="fas fa-spinner fa-spin"></i> Envoi en cours...
              </>
            ) : (
              'Envoyer le message'
            )}
          </button>
        </div>

        {submitStatus === 'success' && (
          <div className="form-feedback success">
            <i className="fas fa-check-circle"></i> Votre message a été envoyé avec succès !
          </div>
        )}
        
        {submitStatus === 'error' && (
          <div className="form-feedback error">
            <i className="fas fa-exclamation-circle"></i> Une erreur est survenue. Veuillez réessayer plus tard.
          </div>
        )}
      </form>
    );
  }
}

// Rendu du composant React
document.addEventListener('DOMContentLoaded', () => {
  const contactFormContainer = document.getElementById('react-contact-form');
  if (contactFormContainer) {
    ReactDOM.render(<ContactForm />, contactFormContainer);
  }
});
