import { useState, useEffect, type FormEvent } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { Lock, Loader2 } from 'lucide-react';
import { usePasswordReset } from '@/shared/hooks/usePasswordReset';
import { PasswordValidator } from '@/shared/utils/validators/password.validator';
import { Alert } from '@/shared/components/ui/Alert';
import { PasswordStrengthIndicator } from '@/shared/components/ui/PasswordStrengthIndicator';

export default function ResetPasswordPage() {
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [success, setSuccess] = useState(false);
  const [validationError, setValidationError] = useState<string | null>(null);
  const { loading, error, confirmReset } = usePasswordReset();
  const navigate = useNavigate();
  const location = useLocation();
  const { email, code } = location.state || {};

  useEffect(() => {
    if (!email || !code) {
      navigate('/mdp-oubli');
    }
  }, [email, code, navigate]);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setValidationError(null);

    const validation = PasswordValidator.validate(newPassword, confirmPassword);
    if (!validation.isValid) {
      setValidationError(validation.errors[0]);
      return;
    }

    await confirmReset({ code, newPassword, confirmPassword }, () => {
      setSuccess(true);
      setTimeout(() => {
        navigate('/connexion');
      }, 2000);
    });
  };

  const passwordsMatch = newPassword && confirmPassword && newPassword === confirmPassword;

  return (
    <div className="min-h-screen flex items-center justify-center bg-gt-light-grey px-4">
      <div className="max-w-md w-full bg-white rounded-lg shadow-lg p-8">
        <div className="text-center mb-6">
          <div className="inline-flex items-center justify-center w-16 h-16 bg-gt-green/10 rounded-full mb-4">
            <Lock className="w-8 h-8 text-gt-green" />
          </div>
          <h1 className="text-2xl font-bold text-gt-dark-green mb-2">
            Nouveau mot de passe
          </h1>
          <p className="text-muted-foreground">
            Définissez votre nouveau mot de passe
          </p>
        </div>

        {success && (
          <Alert variant="success" className="mb-4 animate-fade-in">
            Mot de passe réinitialisé avec succès ! Redirection...
          </Alert>
        )}

        {(error || validationError) && (
          <Alert variant="error" className="mb-4">
            {error || validationError}
          </Alert>
        )}

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label htmlFor="newPassword" className="block text-sm font-medium mb-2">
              Nouveau mot de passe
            </label>
            <input
              id="newPassword"
              type="password"
              value={newPassword}
              onChange={(e) => setNewPassword(e.target.value)}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-gt-green focus:border-transparent"
              placeholder="••••••••"
              disabled={loading || success}
            />
            <PasswordStrengthIndicator password={newPassword} />
          </div>

          <div>
            <label htmlFor="confirmPassword" className="block text-sm font-medium mb-2">
              Confirmer le mot de passe
            </label>
            <input
              id="confirmPassword"
              type="password"
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-gt-green focus:border-transparent"
              placeholder="••••••••"
              disabled={loading || success}
            />
            {confirmPassword && (
              <p className={`mt-2 text-xs ${passwordsMatch ? 'text-green-600' : 'text-red-600'}`}>
                {passwordsMatch ? '✓ Les mots de passe correspondent' : '✗ Les mots de passe ne correspondent pas'}
              </p>
            )}
          </div>

          <button
            type="submit"
            disabled={loading || success}
            className="w-full bg-gt-green text-white py-2 rounded-lg hover:bg-gt-dark-green transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
          >
            {loading && <Loader2 className="w-4 h-4 animate-spin" />}
            {loading ? 'Réinitialisation...' : 'Réinitialiser le mot de passe'}
          </button>
        </form>
      </div>
    </div>
  );
}