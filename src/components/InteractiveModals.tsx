import { FormEvent, useEffect, useState } from 'react';
import { CheckCircle2, Dumbbell, X } from 'lucide-react';
import { MembershipPlan, TrainerProfile, TrainingProgram } from '../data/gymData';
import { SafeImage } from './SafeImage';

interface ProgramModalProps {
  program: TrainingProgram | null;
  onClose: () => void;
  onJoinMembership: () => void;
}

export function ProgramModal({ program, onClose, onJoinMembership }: ProgramModalProps) {
  useEffect(() => {
    if (!program) return;
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && onClose();
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [program, onClose]);

  if (!program) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={program.title}
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 p-4 sm:p-6 backdrop-blur-sm"
      onClick={onClose}
    >
      <div
        className="w-full max-w-2xl overflow-hidden rounded border border-neutral-800 bg-[#101013]"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="relative aspect-[16/9] w-full bg-[#16161A]">
          <SafeImage
            src={program.image}
            alt={program.title}
            className={`h-full w-full object-cover ${program.imagePosition || 'object-center'}`}
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-t from-[#101013] via-[#101013]/30 to-transparent"
          />
          <button
            type="button"
            onClick={onClose}
            aria-label="Close program details"
            className="absolute top-4 right-4 inline-flex h-10 w-10 items-center justify-center rounded border border-neutral-700 bg-[#080809]/85 text-white hover:border-[#FACC15] cursor-pointer"
          >
            <X className="h-5 w-5" />
          </button>
          <div className="absolute bottom-4 left-6 right-6">
            <p className="text-xs font-semibold uppercase tracking-wider text-[#FACC15]">
              {program.index} / {program.schedule}
            </p>
            <h3 className="mt-1 font-display text-3xl font-extrabold uppercase text-white">
              {program.title}
            </h3>
          </div>
        </div>

        <div className="p-6 sm:p-8 space-y-5">
          <div>
            <p className="text-xs font-semibold uppercase tracking-wider text-neutral-400">
              Primary Focus
            </p>
            <p className="mt-1 text-base font-semibold text-white">{program.focus}</p>
            <p className="mt-2.5 text-sm sm:text-base text-neutral-300 leading-relaxed">
              {program.details}
            </p>
          </div>

          <div className="border-t border-neutral-800 pt-5">
            <p className="text-xs font-semibold uppercase tracking-wider text-neutral-400 mb-3">
              Equipment Used
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
              {program.equipment.map((item) => (
                <div
                  key={item}
                  className="flex items-center gap-2 rounded border border-neutral-800 bg-[#151519] px-3 py-2 text-xs text-neutral-200"
                >
                  <Dumbbell className="h-3.5 w-3.5 text-[#DC2626] shrink-0" />
                  <span>{item}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-end gap-3 pt-2">
            <button
              type="button"
              onClick={onClose}
              className="px-5 py-2.5 text-sm font-semibold rounded border border-neutral-700 text-neutral-300 hover:text-white cursor-pointer"
            >
              Close
            </button>
            <button
              type="button"
              onClick={() => {
                onClose();
                onJoinMembership();
              }}
              className="px-6 py-2.5 text-sm font-semibold rounded bg-[#DC2626] text-white hover:bg-[#B91C1C] cursor-pointer"
            >
              View Membership Plans
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

interface EnrollmentModalProps {
  selectedPlan: MembershipPlan | null;
  selectedTrainer: TrainerProfile | null;
  onClose: () => void;
}

export function EnrollmentModal({
  selectedPlan,
  selectedTrainer,
  onClose,
}: EnrollmentModalProps) {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [slot, setSlot] = useState('Morning (5:30 AM – 10:00 AM)');
  const [error, setError] = useState('');
  const [confirmed, setConfirmed] = useState(false);

  const isOpen = Boolean(selectedPlan || selectedTrainer);

  useEffect(() => {
    setName('');
    setPhone('');
    setError('');
    setConfirmed(false);
  }, [selectedPlan, selectedTrainer]);

  useEffect(() => {
    if (!isOpen) return;
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && onClose();
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const digits = phone.replace(/\D/g, '');
    if (!name.trim() || digits.length < 10) {
      setError('Please enter your name and a valid 10-digit phone number.');
      return;
    }
    setError('');
    setConfirmed(true);
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={selectedPlan ? `Join ${selectedPlan.name}` : `Book with ${selectedTrainer?.name}`}
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 p-4 sm:p-6 backdrop-blur-sm"
      onClick={onClose}
    >
      <div
        className="w-full max-w-lg rounded border border-neutral-800 bg-[#101013] p-6 sm:p-8"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4 border-b border-neutral-800 pb-4">
          <div>
            <p className="text-xs font-semibold uppercase tracking-wider text-[#FACC15]">
              {selectedPlan ? 'Membership Enrollment' : 'Trainer Assessment'}
            </p>
            <h3 className="mt-1 font-display text-2xl sm:text-3xl font-extrabold uppercase text-white">
              {selectedPlan ? selectedPlan.name : selectedTrainer?.name}
            </h3>
            {selectedPlan && (
              <p className="mt-1 text-sm text-neutral-300 tabular-nums">
                First Month: <strong className="text-white">{selectedPlan.firstMonthPrice}</strong>{' '}
                · Renewal: <strong className="text-[#FACC15]">{selectedPlan.renewalPrice}</strong>
              </p>
            )}
            {selectedTrainer && (
              <p className="mt-1 text-sm text-neutral-300">
                {selectedTrainer.specialization} · {selectedTrainer.experience}
              </p>
            )}
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close modal"
            className="inline-flex h-10 w-10 items-center justify-center rounded border border-neutral-800 bg-[#151519] text-neutral-300 hover:text-white cursor-pointer"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {confirmed ? (
          <div className="py-6">
            <CheckCircle2 className="h-9 w-9 text-[#FACC15]" />
            <h4 className="mt-3 font-display text-2xl font-bold uppercase text-white">
              Slot Reserved
            </h4>
            <p className="mt-2 text-sm text-neutral-300 leading-relaxed">
              Thank you, <span className="font-semibold text-white">{name}</span>. Your{' '}
              {selectedPlan ? `${selectedPlan.name} onboarding` : 'assessment session'} request for{' '}
              <span className="text-[#FACC15]">{slot}</span> is ready. Visit the SSS MUSCLE FACTORY
              front desk to activate.
            </p>
            <button
              type="button"
              onClick={onClose}
              className="mt-6 w-full py-3 text-sm font-semibold rounded bg-[#DC2626] text-white hover:bg-[#B91C1C] cursor-pointer"
            >
              Done
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} noValidate className="mt-6 space-y-4">
            <div>
              <label
                htmlFor="modal-name"
                className="block text-xs font-semibold uppercase tracking-wider text-neutral-300 mb-1.5"
              >
                Full Name
              </label>
              <input
                id="modal-name"
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Enter your full name"
                className="w-full rounded border border-neutral-700 bg-[#09090B] px-4 py-2.5 text-sm text-white placeholder-neutral-500 focus:border-[#FACC15] focus:outline-none"
              />
            </div>

            <div>
              <label
                htmlFor="modal-phone"
                className="block text-xs font-semibold uppercase tracking-wider text-neutral-300 mb-1.5"
              >
                Phone Number
              </label>
              <input
                id="modal-phone"
                type="tel"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                placeholder="+91 98405 00000"
                className="w-full rounded border border-neutral-700 bg-[#09090B] px-4 py-2.5 text-sm text-white placeholder-neutral-500 focus:border-[#FACC15] focus:outline-none tabular-nums"
              />
            </div>

            <div>
              <label
                htmlFor="modal-slot"
                className="block text-xs font-semibold uppercase tracking-wider text-neutral-300 mb-1.5"
              >
                Preferred Training Slot
              </label>
              <select
                id="modal-slot"
                value={slot}
                onChange={(e) => setSlot(e.target.value)}
                className="w-full rounded border border-neutral-700 bg-[#09090B] px-4 py-2.5 text-sm text-white focus:border-[#FACC15] focus:outline-none"
              >
                <option>Morning (5:30 AM – 10:00 AM)</option>
                <option>Midday (10:00 AM – 4:00 PM)</option>
                <option>Evening (4:00 PM – 10:30 PM)</option>
              </select>
            </div>

            {error && <p className="text-xs text-[#F87171]">{error}</p>}

            <div className="pt-2 flex gap-3">
              <button
                type="button"
                onClick={onClose}
                className="flex-1 py-3 text-sm font-semibold rounded border border-neutral-700 text-neutral-300 hover:text-white cursor-pointer"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="flex-1 py-3 text-sm font-semibold rounded bg-[#DC2626] text-white hover:bg-[#B91C1C] cursor-pointer"
              >
                Confirm Request
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
}
