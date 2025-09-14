import { BrainCircuit, LucideProps } from 'lucide-react';

export const Icons = {
  Logo: (props: LucideProps) => (
    <div className="flex items-center gap-2" {...props}>
      <BrainCircuit className="h-6 w-6 text-primary" />
      <span className="font-headline text-lg font-semibold">MindCare</span>
    </div>
  ),
};
