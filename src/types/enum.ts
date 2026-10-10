export type TYearLevel = 'FIRST' | 'SECOND' | 'THIRD' | 'FOURTH' | 'FIFTH';
export type TDaysOfWeek =
  | 'SEGUNDA'
  | 'TERCA'
  | 'QUARTA'
  | 'QUITA'
  | 'SEXTA'
  | 'SABADO'
  | 'DOMINGO';
export type TSemesterRegistrationStatus = 'UPCOMING' | 'ONGOING' | 'ENDED';
// export type TPaymentStatus = 'PAID' | 'PENDING' | 'OVERDUE';
export type TPaymentStatus = 'PENDING' | 'NOT_PAID' | 'PAID';
export type TStatus = 'APROVE' | 'PENDING' | 'DENIDE';
export type TPaymentMethod = 'INVOICE' | 'EXPRESS';
export type TRegistrationStatus = 'CONFIRMED' | 'WAITING_LIST' | 'CANCELLED';
export type TStudentType = 'NORMAL' | 'CADEIRANTE' | 'BOLSEIRO';
export type TStudentStatus =
  | 'ACTIVE'
  | 'INACTIVE'
  | 'BLOCKED_FINANCIAL'
  | 'RETAINED'
  | 'GRADUATED'
  | 'PENDING_SECTION_ASSIGNMENT';
export type TMarkStatus =
  | 'DISPENSADO'
  | 'ADMITIDO'
  | 'APROVADO'
  | 'RECURSO'
  | 'ESPECIAL'
  | 'REPROVADO'
  | 'PENDENTE';
export type DayOfWeek =
  | 'SEGUNDA'
  | 'TERCA'
  | 'QUARTA'
  | 'QUINTA'
  | 'SEXTA'
  | 'SABADO'
  | 'DOMINGO';
export type TDocumentType =
  | 'BI'
  | 'GRADE_DECLARATION'
  | 'CERTIFICATE'
  | 'PAYMENT_RECEIPT'
  | 'OTHER';
export type TCourseTransfer =
  | 'END_OF_SEMESTER'
  | 'ENROLLMENT_PERIOD'
  | 'ANYTIME';
export type TTransferGradePolicy =
  | 'LOSE_ALL'
  | 'KEEP_EQUIVALENTS'
  | 'ADMIN_DECIDES';
export type SubmitState = 'idle' | 'loading' | 'success' | 'error';

export type TOfferedCourseStatus = 'ACTIVE' | 'CANCELLED' | 'FINISHED';
