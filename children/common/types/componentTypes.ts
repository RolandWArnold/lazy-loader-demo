import { ReactChild, MouseEvent, ChangeEvent, KeyboardEvent } from 'react';

export interface AccordionProps {
  children: ReactChild | ReactChild[];
  title?: string;
  expanded?: boolean;
  className?: string;
  contentClassName?: string;
  maxHeight?: string;
};


export interface AlertProps {
  type: 'error' | 'info' | 'success' | 'warning';
  title: string;
  className?: string;
  description?: string;
  onClose?: () => void;
  delay?: number;
  details?: ReactChild | ReactChild[];
  detailsHeight?: string;
}

export interface AutoSuggestProps extends InputProps {
  onSearch: (searchValue: string) => void;
  onSelectResult: (result: Suggestion) => void;
  suggestions: Suggestion[];
  searchThreshold?: number;
  loading?: boolean;
}

type Suggestion = {
  label: string;
  value: string;
};

export interface ButtonProps {
  children: string | number | ReactChild | ReactChild[];
  onClick: (event: MouseEvent<HTMLButtonElement>) => void;
  id?: string;
  className?: string;
  type?: ButtonType;
  dataId?: string;
  disabled?: boolean;
  loading?: boolean;
  initialFocus?: boolean;
}

type ButtonType =
  | 'default'
  | 'default-destructive'
  | 'neutral'
  | 'brand'
  | 'outline-brand'
  | 'destructive'
  | 'outline-destructive';

export interface DeleteConfirmationDrawerProps {
  isShown: boolean;
  onConfirm: () => void;
  onCancel: () => void;
  className?: string;
  backgroundColor?: string;
  origin?: string;
  loading?: boolean;
}

export interface IconProps {
  icon: string;
  className?: string;
  onClick?: () => void;
  title?: string;
  size?: string;
  color?: string;
  designSystem?: IconDesignSystemType;
  dataId?: string;
}

type IconDesignSystemType = 'lightning' | 'material';

export interface IconArgsType {
  icon: string;
  className?: string;
  color?: string;
  designSystem?: IconDesignSystemType;
}

export interface InputProps {
  name: string;
  value: string | number;
  onChange: (event: ChangeEvent<HTMLInputElement>) => void;
  id?: string;
  className?: string;
  required?: boolean;
  dataId?: string;
  type?: string;
  label?: string;
  placeholder?: string;
  disabled?: boolean;
  icon?: IconArgsType;
  errorMessage?: string;
  canHaveErrorMessage?: boolean;
  min?: string;
  max?: string;
  loading?: boolean;
  initialFocus?: boolean;
  onBlur?: (event: ChangeEvent) => void;
  onKeyUp?: (event: KeyboardEvent) => void;
  onKeyDown?: (event: KeyboardEvent) => void;
}

export interface LoadingSpinnerProps {
  className?: string;
  size?: string;
  type?: 'small' | 'medium' | 'large';
  delayMilliseconds?: number;
}

export interface SelectProps {
  name: string;
  value: string | string[];
  children: ReactChild | ReactChild[];
  onChange: (event: ChangeEvent<HTMLSelectElement>) => void;
  id?: string;
  className?: string;
  required?: boolean;
  dataId?: string;
  label?: string;
  placeholder?: string;
  multiple?: boolean;
  errorMessage?: string;
  disabled?: boolean;
  initialFocus?: boolean;
}

export interface TextAreaProps {
  name: string;
  value: string;
  onChange: (event: ChangeEvent<HTMLTextAreaElement>) => void;
  id?: string;
  className?: string;
  required?: boolean;
  label?: string;
  placeholder?: string;
  disabled?: boolean;
  errorMessage?: string;
  dataId?: string;
  min?: number;
  max?: number;
  initialFocus?: boolean;
  minLengthMessage?: string;
  maxLengthMessage?: string;
}
