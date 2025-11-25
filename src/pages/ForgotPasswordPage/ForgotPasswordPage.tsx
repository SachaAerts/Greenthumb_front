import { useState, type FormEvent } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { Mail, ArrowLeft, Loader2 } from 'lucide-react';
import { usePasswordReset } from '@/shared/hooks/usePasswordReset';
import { EmailValidator } from '@/shared/utils/validators/email.validator';
import { Alert } from '@/shared/components/ui/Alert';

export default function ForgotPasswordPage() {
  const [email, setEmail] = useState('');
  const [success, setSuccess] = useState(false);
  const [validationError, setValidationError] = useState<string | null>(null);
  const { loading, error, requestReset } = usePasswordReset();
  const navigate = useNavigate();

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setValidationError(null);

    const validation = EmailValidator.validate(email);
    if (!validation.isValid) {
      setValidationError(validation.error!);
      return;
    }

    await requestReset({ email }, () => {
      setSuccess(true);
      setTimeout(() => {
        navigate('/code-verif', { state: { email } });
      }, 2000);
    });
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gt-light-grey px-4">
      <div className="max-w-md w-full bg-white rounded-lg shadow-lg p-8">
        <div className="text-center mb-6">
          <div className="inline-flex items-center justify-center w-16 h-16 bg-gt-green/10 rounded-full mb-4">
            <Mail className="w-8 h-8 text-gt-green" />
          </div>
          <h1 className="text-2xl font-bold text-gt-dark-green mb-2">
            Mot de passe oublié ?
          </h1>
          <p className="text-muted-foreground">
            Entrez votre email pour recevoir un code de réinitialisation
          </p>
        </div>

        {success && (
          <Alert variant="success" className="mb-4">
            Si un compte existe, un code vous a été envoyé par email.
          </Alert>
        )}

        {(error || validationError) && (
          <Alert variant="error" className="mb-4">
            {error || validationError}
          </Alert>
        )}

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label htmlFor="email" className="block text-sm font-medium mb-2">
              Adresse email
            </label>
            <input
              id="email"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-gt-green focus:border-transparent"
              placeholder="votre@email.com"
              disabled={loading || success}
            />
          </div>

          <button
            type="submit"
            disabled={loading || success}
            className="w-full bg-gt-green text-white py-2 rounded-lg hover:bg-gt-dark-green transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
          >
            {loading && <Loader2 className="w-4 h-4 animate-spin" />}
            {loading ? 'Envoi en cours...' : 'Envoyer le code'}
          </button>
        </form>

        <div className="mt-6 text-center">
          <Link
            to="/connexion"
            className="inline-flex items-center gap-2 text-gt-green hover:text-gt-dark-green transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            Retour à la connexion
          </Link>
        </div>
      </div>
    </div>
  );
}