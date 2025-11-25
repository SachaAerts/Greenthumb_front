import { useState, useEffect, type FormEvent } from 'react';
import { useNavigate, useLocation, Link } from 'react-router-dom';
import { ShieldCheck, Loader2, ArrowLeft } from 'lucide-react';
import { usePasswordReset } from '@/shared/hooks/usePasswordReset';
import { useCountdown } from '@/shared/hooks/useCountdown';
import { CodeValidator } from '@/shared/utils/validators/code.validator';
import { Alert } from '@/shared/components/ui/Alert';
import { CountdownTimer } from '@/shared/components/ui/CountdownTimer';

const CODE_EXPIRY_SECONDS = 180; // 3 minutes

export default function VerifyCodePage() {
  const [code, setCode] = useState('');
  const [validationError, setValidationError] = useState<string | null>(null);
  const { loading, error, verifyCode, requestReset } = usePasswordReset();
  const { timeLeft, isExpired, formattedTime, reset } = useCountdown(CODE_EXPIRY_SECONDS);
  const navigate = useNavigate();
  const location = useLocation();
  const email = location.state?.email;

  useEffect(() => {
    if (!email) {
      navigate('/mdp-oubli');
    }
  }, [email, navigate]);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setValidationError(null);

    const validation = CodeValidator.validate(code);
    if (!validation.isValid) {
      setValidationError(validation.error!);
      return;
    }

    await verifyCode({ email, code }, () => {
      navigate('/reinitialisation-mdp', { state: { email, code } });
    });
  };

  const handleResend = async () => {
    await requestReset({ email }, () => {
      setCode('');
      reset();
    });
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gt-light-grey px-4">
      <div className="max-w-md w-full bg-white rounded-lg shadow-lg p-8">
        <div className="text-center mb-6">
          <div className="inline-flex items-center justify-center w-16 h-16 bg-gt-green/10 rounded-full mb-4">
            <ShieldCheck className="w-8 h-8 text-gt-green" />
          </div>
          <h1 className="text-2xl font-bold text-gt-dark-green mb-2">
            Vérification du code
          </h1>
          <p className="text-muted-foreground">
            Entrez le code à 6 chiffres envoyé à {email}
          </p>
        </div>

        {(error || validationError) && (
          <Alert variant="error" className="mb-4">
            {error || validationError}
          </Alert>
        )}

        <div className="mb-4">
          <CountdownTimer timeLeft={timeLeft} formattedTime={formattedTime} />
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label htmlFor="code" className="block text-sm font-medium mb-2">
              Code de vérification
            </label>
            <input
              id="code"
              type="text"
              value={code}
              onChange={(e) => setCode(CodeValidator.sanitize(e.target.value))}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg text-center text-2xl font-mono tracking-widest focus:ring-2 focus:ring-gt-green focus:border-transparent"
              placeholder="000000"
              disabled={loading || isExpired}
              maxLength={6}
            />
          </div>

          <button
            type="submit"
            disabled={loading || isExpired || code.length !== 6}
            className="w-full bg-gt-green text-white py-2 rounded-lg hover:bg-gt-dark-green transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
          >
            {loading && <Loader2 className="w-4 h-4 animate-spin" />}
            Vérifier
          </button>
        </form>

        <div className="mt-6 text-center space-y-4">
          <button
            onClick={handleResend}
            disabled={loading || !isExpired}
            className="text-gt-green hover:text-gt-dark-green transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
          >
            Renvoyer un code
          </button>

          <div>
            <Link
              to="/mdp-oubli"
              className="inline-flex items-center gap-2 text-gt-green hover:text-gt-dark-green transition-colors"
            >
              <ArrowLeft className="w-4 h-4" />
              Retour
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}