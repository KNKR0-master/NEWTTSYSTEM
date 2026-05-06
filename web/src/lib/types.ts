export type LeadDto = {
  id: string;
  name: string;
  phone: string;
  source: string;
  interestCategory: string;
  status: string;
  notes?: string | null;
  lostReason?: string | null;
  createdAt: string;
  updatedAt: string;
};

export type ClientDto = {
  id: string;
  name: string;
  phone: string;
  email?: string | null;
  profileType: string;
  stylePreferences?: string | null;
  zipCode: string;
  streetAddress: string;
  addressNumber: string;
  addressComplement: string;
  neighborhood: string;
  city: string;
  stateCode: string;
  naturalness: string;
  ibgeCode: string;
  documentNumber: string;
  secondaryDocument: string;
  municipalRegistration: string;
  birthDay: string;
  birthMonth: string;
  birthYear: string;
  deliveryAddress: string;
  billingAddress: string;
  fatherName: string;
  motherName: string;
  spouseName: string;
  companyName: string;
  companyAddress: string;
  profession: string;
  companyPhone: string;
  admissionInfo: string;
  income: string;
  bankReference: string;
  history: string;
  consultantName: string;
  architectName: string;
  origin: string;
};

export type ReceivableDto = {
  id: string;
  description: string;
  amount: number;
  paidAmount: number;
  status: string;
  dueDate: string;
};

export type PayableDto = {
  id: string;
  description: string;
  category: string;
  amount: number;
  status: string;
  dueDate: string;
  isFixedExpense: boolean;
};

export type TaskItemDto = {
  id: string;
  title: string;
  linkedEntityType: string;
  linkedEntityId?: string | null;
  linkedEntityLabel?: string | null;
  responsibleName: string;
  priority: string;
  urgency: string;
  dueDate: string;
  status: string;
};

export type QuoteDto = {
  id: string;
  leadId?: string | null;
  clientId?: string | null;
  clientName: string;
  quoteNumber: string;
  status: string;
  queueStage: string;
  quoteDate: string;
  validUntil: string;
  probability: string;
  closingTimeframe: string;
  createdAt: string;
  totalAmount: number;
  paymentTermsConfirmed: boolean;
  receivablesGenerated: boolean;
  orderId?: string | null;
  orderNumber?: string | null;
};

export type QuoteWorkspaceDto = {
  id: string;
  clientId?: string | null;
  clientName: string;
  quoteNumber: string;
  status: string;
  queueStage: string;
  quoteDate: string;
  validUntil: string;
  probability: string;
  closingTimeframe: string;
  createdAt: string;
  totalAmount: number;
  paymentTermsConfirmed: boolean;
  receivablesGenerated: boolean;
  entryAmount?: number | null;
  installmentCount?: number | null;
  firstDueDate?: string | null;
  orderId?: string | null;
  orderNumber?: string | null;
  items: Array<{
    category: string;
    description: string;
    quantity: number;
    unitPrice: number;
    totalPrice: number;
  }>;
  receivables: Array<{
    description: string;
    amount: number;
    status: string;
    dueDate: string;
  }>;
};

export type OrderDto = {
  id: string;
  orderNumber: string;
  quoteId: string;
  clientId: string;
  status: string;
  totalAmount: number;
};

export type OrderWorkspaceDto = {
  id: string;
  orderNumber: string;
  quoteNumber: string;
  clientName: string;
  status: string;
  totalAmount: number;
  expectedDeliveryDate: string;
  workspaceFlags: string[];
  receivables: Array<{
    description: string;
    amount: number;
    status: string;
    dueDate: string;
  }>;
  agendaEvents: Array<{
    id: string;
    title: string;
    status: string;
    scheduledFor: string;
  }>;
  productionOrders: Array<{
    id: string;
    productionCode: string;
    productType: string;
    responsibleName: string;
    status: string;
    dueDate: string;
  }>;
};

export type AgendaEventDto = {
  id: string;
  orderId: string;
  orderNumber: string;
  clientId: string;
  clientName: string;
  title: string;
  type: string;
  status: string;
  scheduledFor: string;
  notes?: string | null;
};

export type ProductionOrderDto = {
  id: string;
  productionCode: string;
  orderId: string;
  orderNumber: string;
  clientName: string;
  productType: string;
  responsibleName: string;
  dueDate: string;
  status: string;
  technicalNotes: string[];
};
