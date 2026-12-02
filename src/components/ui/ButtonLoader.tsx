import React, { type ComponentProps } from 'react';
import { Loader2 } from 'lucide-react';

type ButtonProps = ComponentProps<'button'>;

const ButtonLoader = ({ className }: ButtonProps) => {
	return <Loader2 className={`text-button size-5 w-full animate-spin ${className}`} />;
};
export default ButtonLoader;
