import { useEffect, useMemo, useState } from "react";
import { API_BASE_URL, fetchJson } from "../../lib/api";
import { formatCurrency, formatDate, formatRelativeDays } from "../../lib/format";
import type { ClientDto, OrderDto, QuoteDto, QuoteWorkspaceDto, ReceivableDto } from "../../lib/types";

type QuoteApprovalWorkspaceProps = {
  onNavigate: (screen: "Dashboard" | "Leads" | "Clients" | "Quotes" | "Finance" | "Orders" | "Production" | "Agenda") => void;
};

type WorkflowState = {
  entryAmount: string;
  installmentCount: string;
  firstDueDate: string;
  expectedDeliveryDate: string;
  message: string;
};

type CreateQuoteState = {
  quoteNumber: string;
  clientId: string;
  quoteDate: string;
  validityText: string;
  customerName: string;
  documentNumber: string;
  zipCode: string;
  streetAddress: string;
  addressNumber: string;
  addressComplement: string;
  neighborhood: string;
  city: string;
  stateCode: string;
  email: string;
  phones: string;
  deliveryZipCode: string;
  deliveryStreetAddress: string;
  deliveryAddressNumber: string;
  deliveryAddressComplement: string;
  deliveryNeighborhood: string;
  deliveryCity: string;
  deliveryStateCode: string;
  useRegisteredAddressForDelivery: boolean;
  attentionTo: string;
  architectName: string;
  architectHub: string;
  reference: string;
  probability: string;
  closingTimeframe: string;
  hideTotal: boolean;
  introduction: string;
  observations: string;
  paymentConditions: string;
  deliveryLeadTime: string;
  footerText: string;
  itemCategory: string;
  itemDescription: string;
  quantity: string;
  unitPrice: string;
};

type ClientPickerMode = "search" | "create";

type ClientDraftState = {
  name: string;
  documentNumber: string;
  zipCode: string;
  streetAddress: string;
  addressNumber: string;
  addressComplement: string;
  neighborhood: string;
  city: string;
  stateCode: string;
  email: string;
  phones: string;
  secondaryDocument: string;
  municipalRegistration: string;
  birthDate: string;
  deliveryZipCode: string;
  deliveryStreetAddress: string;
  deliveryAddressNumber: string;
  deliveryAddressComplement: string;
  deliveryNeighborhood: string;
  deliveryCity: string;
  deliveryStateCode: string;
  useRegisteredAddressForDelivery: boolean;
  billingAddress: string;
  consultantName: string;
  architectName: string;
  origin: string;
  profileType: string;
  stylePreferences: string;
};

const probabilityOptions = ["Muito alta", "Alta", "M\u00e9dia", "Baixa"] as const;
const closingTimeframeOptions = ["Dentro do m\u00eas", "M\u00eas seguinte", "+ de 60 dias", "Acima de 90 dias"] as const;
const itemCategoryOptions = ["Curtains", "Blinds", "Wallpaper", "Furniture", "Installation"] as const;

const queueDefinitions = [
  {
    id: "OpenQuotes",
    title: "Open quotes",
    description: "Sent quotes still waiting for client closure."
  },
  {
    id: "AwaitingFinanceApproval",
    title: "Approved awaiting finance",
    description: "Commercial approval exists, but finance still needs to lock terms."
  },
  {
    id: "ReadyForOrder",
    title: "Finance released",
    description: "Terms are confirmed and receivables exist. These can turn into orders."
  },
  {
    id: "ConvertedToOrder",
    title: "Converted to order",
    description: "The quote already created an operational order."
  },
  {
    id: "ClosedQuotes",
    title: "Closed / inactive",
    description: "Expired or rejected quotes kept for follow-up and reporting."
  }
] as const;

const initialState: WorkflowState = {
  entryAmount: "7440",
  installmentCount: "3",
  firstDueDate: dateInputValue(),
  expectedDeliveryDate: dateInputValue(14),
  message: ""
};

function createInitialQuoteState(): CreateQuoteState {
  return {
    quoteNumber: createQuoteNumber(),
    clientId: "",
    quoteDate: dateInputValue(),
    validityText: "10 dias.",
    customerName: "",
    documentNumber: "",
    zipCode: "",
    streetAddress: "",
    addressNumber: "",
    addressComplement: "",
    neighborhood: "",
    city: "",
    stateCode: "MG",
    email: "",
    phones: "",
    deliveryZipCode: "",
    deliveryStreetAddress: "",
    deliveryAddressNumber: "",
    deliveryAddressComplement: "",
    deliveryNeighborhood: "",
    deliveryCity: "",
    deliveryStateCode: "MG",
    useRegisteredAddressForDelivery: false,
    attentionTo: "",
    architectName: "",
    architectHub: "",
    reference: "",
    probability: "",
    closingTimeframe: "",
    hideTotal: false,
    introduction: "Atendendo \u00e0 sua solicita\u00e7\u00e3o segue abaixo nossa proposta:",
    observations:
      "A instala\u00e7\u00e3o e a cola de pisos e pap\u00e9is de parede n\u00e3o est\u00e3o inclusas no or\u00e7amento.\nGarantimos 1 ano de garantia do fabricante.",
    paymentConditions:
      "- Desconto especial para pagamento antecipado;\n- Parcelamento em at\u00e9 10x (consulte-nos para condi\u00e7\u00f5es).",
    deliveryLeadTime: "15 a 60 dias a partir da confer\u00eancia de medidas e especifica\u00e7\u00f5es no local (\u00e0 combinar).",
    footerText:
      "Av. Deputado Esteves Rodrigues, 884, Centro, Montes Claros - MG - www.tthome.com.br\n(38) 3222-7711 / (38) 99993-4175",
    itemCategory: itemCategoryOptions[0],
    itemDescription: "",
    quantity: "1",
    unitPrice: ""
  };
}

function createInitialClientDraft(): ClientDraftState {
  return {
    name: "",
    documentNumber: "",
    zipCode: "",
    streetAddress: "",
    addressNumber: "",
    addressComplement: "",
    neighborhood: "",
    city: "",
    stateCode: "MG",
    email: "",
    phones: "",
    secondaryDocument: "",
    municipalRegistration: "",
    birthDate: "",
    deliveryZipCode: "",
    deliveryStreetAddress: "",
    deliveryAddressNumber: "",
    deliveryAddressComplement: "",
    deliveryNeighborhood: "",
    deliveryCity: "",
    deliveryStateCode: "MG",
    useRegisteredAddressForDelivery: false,
    billingAddress: "",
    consultantName: "Joao",
    architectName: "O Proprio",
    origin: "Nao Informado",
    profileType: "Final Client",
    stylePreferences: ""
  };
}

export function QuoteApprovalWorkspace({ onNavigate }: QuoteApprovalWorkspaceProps) {
  const [quotes, setQuotes] = useState<QuoteDto[]>([]);
  const [clients, setClients] = useState<ClientDto[]>([]);
  const [selectedQuoteId, setSelectedQuoteId] = useState<string>("");
  const [workspace, setWorkspace] = useState<QuoteWorkspaceDto | null>(null);
  const [state, setState] = useState<WorkflowState>(initialState);
  const [createState, setCreateState] = useState<CreateQuoteState>(createInitialQuoteState);
  const [isBusy, setIsBusy] = useState(false);
  const [isCreating, setIsCreating] = useState(false);
  const [isClientPickerOpen, setIsClientPickerOpen] = useState(false);
  const [clientPickerMode, setClientPickerMode] = useState<ClientPickerMode>("search");
  const [clientSearch, setClientSearch] = useState("");
  const [clientDraft, setClientDraft] = useState<ClientDraftState>(createInitialClientDraft);
  const [isCreatingClient, setIsCreatingClient] = useState(false);

  useEffect(() => {
    void loadInitialData();
  }, []);

  useEffect(() => {
    if (!selectedQuoteId) {
      setWorkspace(null);
      return;
    }

    fetchJson<QuoteWorkspaceDto>(`/quotes/${selectedQuoteId}/workspace`)
      .then((item) => {
        setWorkspace(item);
        setState((current) => ({
          ...current,
          entryAmount: item.entryAmount?.toString() ?? current.entryAmount,
          installmentCount: item.installmentCount?.toString() ?? current.installmentCount,
          firstDueDate: item.firstDueDate ?? current.firstDueDate
        }));
      })
      .catch(() => setWorkspace(null));
  }, [selectedQuoteId]);

  useEffect(() => {
    if (!createState.useRegisteredAddressForDelivery) {
      return;
    }

    setCreateState((current) => ({
      ...current,
      deliveryZipCode: current.zipCode,
      deliveryStreetAddress: current.streetAddress,
      deliveryAddressNumber: current.addressNumber,
      deliveryAddressComplement: current.addressComplement,
      deliveryNeighborhood: current.neighborhood,
      deliveryCity: current.city,
      deliveryStateCode: current.stateCode
    }));
  }, [
    createState.useRegisteredAddressForDelivery,
    createState.zipCode,
    createState.streetAddress,
    createState.addressNumber,
    createState.addressComplement,
    createState.neighborhood,
    createState.city,
    createState.stateCode
  ]);

  useEffect(() => {
    if (!clientDraft.useRegisteredAddressForDelivery) {
      return;
    }

    setClientDraft((current) => ({
      ...current,
      deliveryZipCode: current.zipCode,
      deliveryStreetAddress: current.streetAddress,
      deliveryAddressNumber: current.addressNumber,
      deliveryAddressComplement: current.addressComplement,
      deliveryNeighborhood: current.neighborhood,
      deliveryCity: current.city,
      deliveryStateCode: current.stateCode
    }));
  }, [
    clientDraft.useRegisteredAddressForDelivery,
    clientDraft.zipCode,
    clientDraft.streetAddress,
    clientDraft.addressNumber,
    clientDraft.addressComplement,
    clientDraft.neighborhood,
    clientDraft.city,
    clientDraft.stateCode
  ]);

  const groupedQuotes = useMemo(
    () =>
      queueDefinitions.map((queue) => ({
        ...queue,
        items: quotes.filter((quote) => quote.queueStage === queue.id)
      })),
    [quotes]
  );

  const filteredClients = useMemo(
    () =>
      clients.filter((client) =>
        `${client.name} ${client.phone} ${client.email ?? ""} ${client.documentNumber}`.toLowerCase().includes(clientSearch.toLowerCase())
      ),
    [clients, clientSearch]
  );

  async function loadInitialData(preferredId?: string) {
    const [quoteItems, clientItems] = await Promise.all([
      fetchJson<QuoteDto[]>("/quotes"),
      fetchJson<ClientDto[]>("/clients")
    ]);

    setQuotes(quoteItems);
    setClients(clientItems);

    const keepCurrent = preferredId ?? selectedQuoteId;
    if (keepCurrent && quoteItems.some((quote) => quote.id === keepCurrent)) {
      setSelectedQuoteId(keepCurrent);
      return;
    }

    setSelectedQuoteId(quoteItems[0]?.id ?? "");
  }

  function openClientPicker(mode: ClientPickerMode) {
    setClientPickerMode(mode);
    setClientSearch("");
    if (mode === "create") {
      setClientDraft(createInitialClientDraft());
    }
    setIsClientPickerOpen(true);
  }

  function clearQuoteForm() {
    setCreateState(createInitialQuoteState());
    setState((current) => ({ ...current, message: "Quote form cleared." }));
  }

  function applyClientToQuote(client: ClientDto) {
    setCreateState((current) => {
      const nextState: CreateQuoteState = {
        ...current,
        clientId: client.id,
        customerName: client.name,
        documentNumber: formatBrazilianDocumentInput(client.documentNumber),
        zipCode: client.zipCode,
        streetAddress: client.streetAddress,
        addressNumber: client.addressNumber,
        addressComplement: client.addressComplement,
        neighborhood: client.neighborhood,
        city: client.city,
        stateCode: client.stateCode || current.stateCode,
        email: client.email ?? "",
        phones: client.phone,
        attentionTo: current.attentionTo || client.name,
        architectName: client.architectName || current.architectName,
        reference: client.origin || current.reference
      };

      if (current.useRegisteredAddressForDelivery) {
        nextState.deliveryZipCode = client.zipCode;
        nextState.deliveryStreetAddress = client.streetAddress;
        nextState.deliveryAddressNumber = client.addressNumber;
        nextState.deliveryAddressComplement = client.addressComplement;
        nextState.deliveryNeighborhood = client.neighborhood;
        nextState.deliveryCity = client.city;
        nextState.deliveryStateCode = client.stateCode || current.deliveryStateCode;
      }

      return nextState;
    });

    setIsClientPickerOpen(false);
    setState((current) => ({ ...current, message: `${client.name} linked to the quote.` }));
  }

  async function createClientFromModal() {
    if (!clientDraft.name.trim() || !clientDraft.phones.trim()) {
      setState((current) => ({ ...current, message: "Client name and phone are required." }));
      return;
    }

    setIsCreatingClient(true);
    setState((current) => ({ ...current, message: "" }));

    try {
      const birthDateParts = splitDateInput(clientDraft.birthDate);
      const created = await post<ClientDto>("/clients", {
        name: clientDraft.name,
        phone: clientDraft.phones,
        email: clientDraft.email || null,
        profileType: clientDraft.profileType,
        stylePreferences: clientDraft.stylePreferences || null,
        zipCode: clientDraft.zipCode,
        streetAddress: clientDraft.streetAddress,
        addressNumber: clientDraft.addressNumber,
        addressComplement: clientDraft.addressComplement,
        neighborhood: clientDraft.neighborhood,
        city: clientDraft.city,
        stateCode: clientDraft.stateCode,
        naturalness: "",
        ibgeCode: "",
        documentNumber: clientDraft.documentNumber,
        secondaryDocument: clientDraft.secondaryDocument,
        municipalRegistration: clientDraft.municipalRegistration,
        birthDay: birthDateParts.day,
        birthMonth: birthDateParts.month,
        birthYear: birthDateParts.year,
        deliveryAddress: serializeAddress({
          zipCode: clientDraft.deliveryZipCode,
          streetAddress: clientDraft.deliveryStreetAddress,
          addressNumber: clientDraft.deliveryAddressNumber,
          addressComplement: clientDraft.deliveryAddressComplement,
          neighborhood: clientDraft.deliveryNeighborhood,
          city: clientDraft.deliveryCity,
          stateCode: clientDraft.deliveryStateCode
        }),
        billingAddress: clientDraft.billingAddress,
        fatherName: "",
        motherName: "",
        spouseName: "",
        companyName: "",
        companyAddress: "",
        profession: "",
        companyPhone: "",
        admissionInfo: "",
        income: "",
        bankReference: "",
        history: "",
        consultantName: clientDraft.consultantName,
        architectName: clientDraft.architectName,
        origin: clientDraft.origin
      });

      setClients((current) => [...current, created].sort((left, right) => left.name.localeCompare(right.name)));
      applyClientToQuote(created);
      setClientDraft(createInitialClientDraft());
      setState((current) => ({ ...current, message: `${created.name} created and linked to the quote.` }));
    } catch (error) {
      setState((current) => ({
        ...current,
        message: error instanceof Error ? error.message : "Could not create client."
      }));
    } finally {
      setIsCreatingClient(false);
    }
  }

  async function createQuote() {
    if (!createState.quoteNumber.trim()) {
      setState((current) => ({ ...current, message: "Quote number is required." }));
      return;
    }

    if (!createState.customerName.trim()) {
      setState((current) => ({ ...current, message: "Client name is required." }));
      return;
    }

    if (!createState.probability) {
      setState((current) => ({ ...current, message: "Select a probability for this quote." }));
      return;
    }

    if (!createState.closingTimeframe) {
      setState((current) => ({ ...current, message: "Select a closing time for this quote." }));
      return;
    }

    if (!createState.itemDescription.trim()) {
      setState((current) => ({ ...current, message: "The first quote item needs a description." }));
      return;
    }

    const quantity = Number(createState.quantity);
    const unitPrice = Number(createState.unitPrice);
    if (!Number.isFinite(quantity) || quantity <= 0 || !Number.isFinite(unitPrice) || unitPrice <= 0) {
      setState((current) => ({ ...current, message: "Quantity and unit price must be valid positive numbers." }));
      return;
    }

    setIsCreating(true);
    setState((current) => ({ ...current, message: "" }));

    try {
      const created = await post<QuoteDto>("/quotes", {
        quoteNumber: createState.quoteNumber,
        leadId: null,
        clientId: createState.clientId || null,
        quoteDate: createState.quoteDate,
        validUntil: addDaysToDateInput(createState.quoteDate, 10),
        probability: createState.probability,
        closingTimeframe: createState.closingTimeframe,
        registrationDetails: {
          customerName: createState.customerName,
          documentNumber: createState.documentNumber,
          streetAddress: serializeAddress({
            zipCode: createState.zipCode,
            streetAddress: createState.streetAddress,
            addressNumber: createState.addressNumber,
            addressComplement: createState.addressComplement,
            neighborhood: createState.neighborhood,
            city: createState.city,
            stateCode: createState.stateCode
          }),
          addressNumber: createState.addressNumber,
          addressComplement: createState.addressComplement,
          neighborhood: createState.neighborhood,
          city: createState.city,
          stateCode: createState.stateCode,
          zipCode: createState.zipCode,
          ibgeCode: "",
          email: createState.email,
          phones: createState.phones,
          deliveryAddress: serializeAddress({
            zipCode: createState.deliveryZipCode,
            streetAddress: createState.deliveryStreetAddress,
            addressNumber: createState.deliveryAddressNumber,
            addressComplement: createState.deliveryAddressComplement,
            neighborhood: createState.deliveryNeighborhood,
            city: createState.deliveryCity,
            stateCode: createState.deliveryStateCode
          }),
          attentionTo: createState.attentionTo,
          architectName: createState.architectName,
          architectHub: createState.architectHub,
          reference: createState.reference,
          hideTotal: createState.hideTotal,
          introduction: createState.introduction,
          observations: createState.observations,
          paymentConditions: createState.paymentConditions,
          deliveryLeadTime: createState.deliveryLeadTime,
          footerText: createState.footerText
        },
        items: [
          {
            category: createState.itemCategory,
            description: createState.itemDescription,
            quantity,
            unitPrice
          }
        ]
      });

      setCreateState(createInitialQuoteState());
      await loadInitialData(created.id);
      setState((current) => ({ ...current, message: `Quote ${created.quoteNumber} created.` }));
    } catch (error) {
      setState((current) => ({
        ...current,
        message: error instanceof Error ? error.message : "Could not create quote."
      }));
    } finally {
      setIsCreating(false);
    }
  }

  async function approveQuote() {
    await runWorkflowStep(async () => {
      await post(`/quotes/${selectedQuoteId}/approve`);
      await refreshWorkspace("Quote approved and moved to the finance queue.");
    });
  }

  async function definePaymentTerms() {
    await runWorkflowStep(async () => {
      await put(`/quotes/${selectedQuoteId}/payment-terms`, {
        entryAmount: Number(state.entryAmount),
        installmentCount: Number(state.installmentCount),
        firstDueDate: state.firstDueDate
      });
      await refreshWorkspace("Payment terms confirmed by finance.");
    });
  }

  async function generateReceivables() {
    await runWorkflowStep(async () => {
      await post<ReceivableDto[]>(`/quotes/${selectedQuoteId}/receivables/generate`);
      await refreshWorkspace("Receivables generated. Quote is ready to become an order.");
    });
  }

  async function createOrder() {
    await runWorkflowStep(async () => {
      const order = await post<OrderDto>("/orders", {
        quoteId: selectedQuoteId,
        expectedDeliveryDate: state.expectedDeliveryDate
      });

      await refreshWorkspace(`Order ${order.orderNumber} created and released to operations.`);
    });
  }

  async function runWorkflowStep(action: () => Promise<void>) {
    if (!selectedQuoteId) {
      return;
    }

    setIsBusy(true);
    try {
      await action();
    } catch (error) {
      setState((current) => ({
        ...current,
        message: error instanceof Error ? error.message : "Unexpected workflow error."
      }));
    } finally {
      setIsBusy(false);
    }
  }

  async function refreshWorkspace(message: string) {
    const [updatedWorkspace, updatedQuotes] = await Promise.all([
      fetchJson<QuoteWorkspaceDto>(`/quotes/${selectedQuoteId}/workspace`),
      fetchJson<QuoteDto[]>("/quotes")
    ]);

    setWorkspace(updatedWorkspace);
    setQuotes(updatedQuotes);
    setState((current) => ({ ...current, message }));
  }

  return (
    <div className="stack">
      <section className="panel accent-panel quote-registration-sheet">
        <div className="quote-sheet-header">
          <span>{"Cadastro de or\u00e7amento"}</span>
        </div>

        <div className="quote-sheet-body">
          <div className="quote-sheet-toolbar">
            <div>
              <p className="eyebrow">Novo or\u00e7amento</p>
              <h3>Preencha a proposta com agilidade e sem perder o contexto do cliente.</h3>
            </div>
            <button type="button" className="secondary-button compact-button" onClick={clearQuoteForm}>
              Limpar campos
            </button>
          </div>

          <div className="quote-sheet-grid">
            <label>
              {"N\u00ba or\u00e7amento"}
              <input
                value={createState.quoteNumber}
                onChange={(event) => setCreateState((current) => ({ ...current, quoteNumber: event.target.value }))}
              />
            </label>
            <label className="quote-span-2">
              {"Data"}
              <input
                type="date"
                value={createState.quoteDate}
                onChange={(event) => setCreateState((current) => ({ ...current, quoteDate: event.target.value }))}
              />
            </label>
          </div>

          <div className="quote-sheet-grid">
            <label className="quote-span-3">
              {"Cliente"}
              <div className="quote-inline-action">
                <input
                  value={createState.customerName}
                  onChange={(event) => setCreateState((current) => ({ ...current, customerName: event.target.value, clientId: "" }))}
                />
                <button type="button" className="secondary-button compact-button" onClick={() => openClientPicker("search")}>
                  Buscar cliente
                </button>
              </div>
            </label>
            <label>
              {"CPF/CNPJ"}
              <input
                value={createState.documentNumber}
                onChange={(event) =>
                  setCreateState((current) => ({ ...current, documentNumber: formatBrazilianDocumentInput(event.target.value) }))
                }
              />
            </label>
          </div>

          <div className="quote-sheet-grid">
            <label>
              {"CEP"}
              <input
                value={createState.zipCode}
                onChange={(event) => setCreateState((current) => ({ ...current, zipCode: event.target.value }))}
              />
            </label>
            <label className="quote-span-2">
              {"Endere\u00e7o"}
              <input
                value={createState.streetAddress}
                onChange={(event) => setCreateState((current) => ({ ...current, streetAddress: event.target.value }))}
              />
            </label>
            <label>
              {"N\u00ba"}
              <input
                value={createState.addressNumber}
                onChange={(event) => setCreateState((current) => ({ ...current, addressNumber: event.target.value }))}
              />
            </label>

            <label className="quote-span-2">
              {"Complemento"}
              <input
                value={createState.addressComplement}
                onChange={(event) => setCreateState((current) => ({ ...current, addressComplement: event.target.value }))}
              />
            </label>
            <label className="quote-span-2">
              {"Bairro"}
              <input
                value={createState.neighborhood}
                onChange={(event) => setCreateState((current) => ({ ...current, neighborhood: event.target.value }))}
              />
            </label>

            <label className="quote-span-2">
              {"Cidade"}
              <input
                value={createState.city}
                onChange={(event) => setCreateState((current) => ({ ...current, city: event.target.value }))}
              />
            </label>
            <label>
              {"UF"}
              <input
                maxLength={2}
                value={createState.stateCode}
                onChange={(event) => setCreateState((current) => ({ ...current, stateCode: event.target.value.toUpperCase() }))}
              />
            </label>
            <label>
              {"E-mail"}
              <input
                value={createState.email}
                onChange={(event) => setCreateState((current) => ({ ...current, email: event.target.value }))}
              />
            </label>
            <label>
              {"Telefones"}
              <input
                value={createState.phones}
                onChange={(event) => setCreateState((current) => ({ ...current, phones: formatBrazilianPhoneInput(event.target.value) }))}
                placeholder="+55 (38) 99999-4175"
              />
            </label>
          </div>

          <div className="quote-subsection-title">{"Endere\u00e7o de entrega"}</div>
          <div className="quote-sheet-grid quote-address-toggle-row">
            <label className="quote-checkbox">
              <span>{"Usar o mesmo endere\u00e7o cadastrado"}</span>
              <input
                type="checkbox"
                checked={createState.useRegisteredAddressForDelivery}
                onChange={(event) => setCreateState((current) => ({ ...current, useRegisteredAddressForDelivery: event.target.checked }))}
              />
            </label>
          </div>
          <div className="quote-sheet-grid">
            <label>
              {"CEP"}
              <input
                disabled={createState.useRegisteredAddressForDelivery}
                value={createState.deliveryZipCode}
                onChange={(event) => setCreateState((current) => ({ ...current, deliveryZipCode: event.target.value }))}
              />
            </label>
            <label className="quote-span-2">
              {"Endere\u00e7o"}
              <input
                disabled={createState.useRegisteredAddressForDelivery}
                value={createState.deliveryStreetAddress}
                onChange={(event) => setCreateState((current) => ({ ...current, deliveryStreetAddress: event.target.value }))}
              />
            </label>
            <label>
              {"N\u00ba"}
              <input
                disabled={createState.useRegisteredAddressForDelivery}
                value={createState.deliveryAddressNumber}
                onChange={(event) => setCreateState((current) => ({ ...current, deliveryAddressNumber: event.target.value }))}
              />
            </label>
            <label className="quote-span-2">
              {"Complemento"}
              <input
                disabled={createState.useRegisteredAddressForDelivery}
                value={createState.deliveryAddressComplement}
                onChange={(event) => setCreateState((current) => ({ ...current, deliveryAddressComplement: event.target.value }))}
              />
            </label>
            <label className="quote-span-2">
              {"Bairro"}
              <input
                disabled={createState.useRegisteredAddressForDelivery}
                value={createState.deliveryNeighborhood}
                onChange={(event) => setCreateState((current) => ({ ...current, deliveryNeighborhood: event.target.value }))}
              />
            </label>
            <label className="quote-span-2">
              {"Cidade"}
              <input
                disabled={createState.useRegisteredAddressForDelivery}
                value={createState.deliveryCity}
                onChange={(event) => setCreateState((current) => ({ ...current, deliveryCity: event.target.value }))}
              />
            </label>
            <label>
              {"UF"}
              <input
                disabled={createState.useRegisteredAddressForDelivery}
                value={createState.deliveryStateCode}
                onChange={(event) => setCreateState((current) => ({ ...current, deliveryStateCode: event.target.value.toUpperCase() }))}
              />
            </label>
          </div>

          <div className="quote-sheet-grid">
            <label>
              {"A/C"}
              <input
                value={createState.attentionTo}
                onChange={(event) => setCreateState((current) => ({ ...current, attentionTo: event.target.value }))}
              />
            </label>
            <label>
              {"Arquiteto"}
              <input
                value={createState.architectName}
                onChange={(event) => setCreateState((current) => ({ ...current, architectName: event.target.value }))}
              />
            </label>
            <label>
              {"N\u00facleo arquiteto"}
              <input
                value={createState.architectHub}
                onChange={(event) => setCreateState((current) => ({ ...current, architectHub: event.target.value }))}
              />
            </label>
            <label>
              {"Refer\u00eancia"}
              <input
                value={createState.reference}
                onChange={(event) => setCreateState((current) => ({ ...current, reference: event.target.value }))}
              />
            </label>
          </div>

          <div className="quote-sheet-grid quote-commercial-grid">
            <label>
              {"Probabilidade"}
              <select
                value={createState.probability}
                onChange={(event) => setCreateState((current) => ({ ...current, probability: event.target.value }))}
              >
                <option value="" disabled>
                  Escolha
                </option>
                {probabilityOptions.map((option) => (
                  <option key={option} value={option}>
                    {option}
                  </option>
                ))}
              </select>
            </label>
            <label>
              {"Tempo de fechamento"}
              <select
                value={createState.closingTimeframe}
                onChange={(event) => setCreateState((current) => ({ ...current, closingTimeframe: event.target.value }))}
              >
                <option value="" disabled>
                  Escolha
                </option>
                {closingTimeframeOptions.map((option) => (
                  <option key={option} value={option}>
                    {option}
                  </option>
                ))}
              </select>
            </label>
            <label className="quote-checkbox">
              <span>{"Ocultar total"}</span>
              <input
                type="checkbox"
                checked={createState.hideTotal}
                onChange={(event) => setCreateState((current) => ({ ...current, hideTotal: event.target.checked }))}
              />
            </label>
          </div>

          <div className="quote-text-grid">
            <label>
              {"Introdu\u00e7\u00e3o"}
              <textarea
                value={createState.introduction}
                onChange={(event) => setCreateState((current) => ({ ...current, introduction: event.target.value }))}
              />
            </label>
            <label>
              {"Observa\u00e7\u00f5es"}
              <textarea
                value={createState.observations}
                onChange={(event) => setCreateState((current) => ({ ...current, observations: event.target.value }))}
              />
            </label>
            <label>
              {"2. Condi\u00e7\u00f5es de pagamento"}
              <textarea
                value={createState.paymentConditions}
                onChange={(event) => setCreateState((current) => ({ ...current, paymentConditions: event.target.value }))}
              />
            </label>
            <label>
              {"3. Prazo de entrega"}
              <textarea
                value={createState.deliveryLeadTime}
                onChange={(event) => setCreateState((current) => ({ ...current, deliveryLeadTime: event.target.value }))}
              />
            </label>
            <label>
              {"4. Validade"}
              <textarea
                value={createState.validityText}
                onChange={(event) => setCreateState((current) => ({ ...current, validityText: event.target.value }))}
              />
            </label>
            <label>
              {"Rodap\u00e9"}
              <textarea
                value={createState.footerText}
                onChange={(event) => setCreateState((current) => ({ ...current, footerText: event.target.value }))}
              />
            </label>
          </div>

          <div className="quote-subsection-title">{"Primeiro item do or\u00e7amento"}</div>
          <div className="quote-sheet-grid">
            <label>
              {"Categoria"}
              <select
                value={createState.itemCategory}
                onChange={(event) => setCreateState((current) => ({ ...current, itemCategory: event.target.value }))}
              >
                {itemCategoryOptions.map((option) => (
                  <option key={option} value={option}>
                    {option}
                  </option>
                ))}
              </select>
            </label>
            <label className="quote-span-2">
              {"Descri\u00e7\u00e3o"}
              <input
                value={createState.itemDescription}
                onChange={(event) => setCreateState((current) => ({ ...current, itemDescription: event.target.value }))}
              />
            </label>
            <label>
              {"Quantidade"}
              <input
                type="number"
                min="0.01"
                step="0.01"
                value={createState.quantity}
                onChange={(event) => setCreateState((current) => ({ ...current, quantity: event.target.value }))}
              />
            </label>
            <label>
              {"Valor unit\u00e1rio"}
              <input
                type="number"
                min="0.01"
                step="0.01"
                value={createState.unitPrice}
                onChange={(event) => setCreateState((current) => ({ ...current, unitPrice: event.target.value }))}
              />
            </label>
          </div>

          <div className="quote-submit-row">
            <button type="button" className="primary-button" disabled={isCreating} onClick={createQuote}>
              {isCreating ? "Cadastrando..." : "Cadastrar"}
            </button>
          </div>
        </div>
      </section>

      {isClientPickerOpen && (
        <div className="modal-backdrop" role="presentation" onClick={() => setIsClientPickerOpen(false)}>
          <section className="modal-panel client-modal" role="dialog" aria-modal="true" onClick={(event) => event.stopPropagation()}>
            <header className="modal-header">
              <div>
                <p className="eyebrow">Cliente</p>
                <h3>Selecionar ou cadastrar cliente</h3>
              </div>
              <button type="button" className="secondary-button compact-button" onClick={() => setIsClientPickerOpen(false)}>
                Fechar
              </button>
            </header>

            <div className="modal-tabs">
              <button
                type="button"
                className={clientPickerMode === "search" ? "nav-button active compact-button" : "nav-button compact-button"}
                onClick={() => setClientPickerMode("search")}
              >
                Localizar cliente
              </button>
              <button
                type="button"
                className={clientPickerMode === "create" ? "nav-button active compact-button" : "nav-button compact-button"}
                onClick={() => setClientPickerMode("create")}
              >
                Novo cliente
              </button>
            </div>

            {clientPickerMode === "search" ? (
              <div className="modal-search-layout">
                <div className="stack compact">
                  <label>
                    Buscar por nome, telefone ou documento
                    <input value={clientSearch} onChange={(event) => setClientSearch(event.target.value)} placeholder="Digite para localizar" />
                  </label>
                  <div className="table-like">
                    {filteredClients.map((client) => (
                      <div key={client.id} className="card">
                        <strong>{client.name}</strong>
                        <span>{client.documentNumber || client.phone}</span>
                        <small>{client.city}{client.stateCode ? ` - ${client.stateCode}` : ""}</small>
                        <div className="hero-actions wrap">
                          <button type="button" className="primary-button compact-button" onClick={() => applyClientToQuote(client)}>
                            Usar cliente
                          </button>
                        </div>
                      </div>
                    ))}
                    {!filteredClients.length && (
                      <div className="card">
                        <strong>Nenhum cliente encontrado</strong>
                        <span>Tente outro termo de busca ou cadastre um novo cliente.</span>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            ) : (
              <div className="client-sheet">
                <div className="quote-sheet-toolbar">
                  <div>
                    <p className="eyebrow">Novo cliente</p>
                    <h3>Cadastre o cliente com os dados essenciais e use no orçamento sem sair da tela.</h3>
                  </div>
                  <button type="button" className="secondary-button compact-button" onClick={() => setClientDraft(createInitialClientDraft())}>
                    Limpar campos
                  </button>
                </div>

                <div className="client-section-bar">CLIENTE</div>
                <div className="client-sheet-grid">
                  <label className="client-span-2">
                    Nome
                    <input value={clientDraft.name} onChange={(event) => setClientDraft((current) => ({ ...current, name: event.target.value }))} />
                  </label>
                  <label className="client-span-2">
                    CPF/CNPJ
                    <input
                      value={clientDraft.documentNumber}
                      onChange={(event) =>
                        setClientDraft((current) => ({ ...current, documentNumber: formatBrazilianDocumentInput(event.target.value) }))
                      }
                    />
                  </label>
                  <label>
                    CEP
                    <input value={clientDraft.zipCode} onChange={(event) => setClientDraft((current) => ({ ...current, zipCode: event.target.value }))} />
                  </label>
                  <label className="client-span-2">
                    Endereço
                    <input value={clientDraft.streetAddress} onChange={(event) => setClientDraft((current) => ({ ...current, streetAddress: event.target.value }))} />
                  </label>
                  <label>
                    Nº
                    <input value={clientDraft.addressNumber} onChange={(event) => setClientDraft((current) => ({ ...current, addressNumber: event.target.value }))} />
                  </label>
                  <label className="client-span-2">
                    Complemento
                    <input value={clientDraft.addressComplement} onChange={(event) => setClientDraft((current) => ({ ...current, addressComplement: event.target.value }))} />
                  </label>
                  <label className="client-span-2">
                    Bairro
                    <input value={clientDraft.neighborhood} onChange={(event) => setClientDraft((current) => ({ ...current, neighborhood: event.target.value }))} />
                  </label>
                  <label>
                    Cidade
                    <input value={clientDraft.city} onChange={(event) => setClientDraft((current) => ({ ...current, city: event.target.value }))} />
                  </label>
                  <label>
                    UF
                    <input value={clientDraft.stateCode} onChange={(event) => setClientDraft((current) => ({ ...current, stateCode: event.target.value.toUpperCase() }))} />
                  </label>
                  <label className="client-span-4">
                    E-mail
                    <input value={clientDraft.email} onChange={(event) => setClientDraft((current) => ({ ...current, email: event.target.value }))} />
                  </label>
                  <label className="client-span-4">
                    Telefones
                    <input
                      value={clientDraft.phones}
                      onChange={(event) => setClientDraft((current) => ({ ...current, phones: formatBrazilianPhoneInput(event.target.value) }))}
                      placeholder="+55 (38) 99999-4175"
                    />
                  </label>
                  <label className="client-span-2">
                    RG/IE
                    <input value={clientDraft.secondaryDocument} onChange={(event) => setClientDraft((current) => ({ ...current, secondaryDocument: event.target.value }))} />
                  </label>
                  <label className="client-span-2">
                    InsMun.
                    <input value={clientDraft.municipalRegistration} onChange={(event) => setClientDraft((current) => ({ ...current, municipalRegistration: event.target.value }))} />
                  </label>
                  <label className="client-span-2">
                    Nascimento
                    <input type="date" value={clientDraft.birthDate} onChange={(event) => setClientDraft((current) => ({ ...current, birthDate: event.target.value }))} />
                  </label>
                </div>

                <div className="client-section-bar">INFORMAÇÕES ENTREGA</div>

                <div className="quote-sheet-grid quote-address-toggle-row">
                  <label className="quote-checkbox">
                    <span>Usar o mesmo endereco cadastrado</span>
                    <input
                      type="checkbox"
                      checked={clientDraft.useRegisteredAddressForDelivery}
                      onChange={(event) =>
                        setClientDraft((current) => ({ ...current, useRegisteredAddressForDelivery: event.target.checked }))
                      }
                    />
                  </label>
                </div>
                <div className="client-sheet-grid">
                  <label>
                    CEP
                    <input
                      disabled={clientDraft.useRegisteredAddressForDelivery}
                      value={clientDraft.deliveryZipCode}
                      onChange={(event) => setClientDraft((current) => ({ ...current, deliveryZipCode: event.target.value }))}
                    />
                  </label>
                  <label className="client-span-2">
                    Endereco
                    <input
                      disabled={clientDraft.useRegisteredAddressForDelivery}
                      value={clientDraft.deliveryStreetAddress}
                      onChange={(event) => setClientDraft((current) => ({ ...current, deliveryStreetAddress: event.target.value }))}
                    />
                  </label>
                  <label>
                    Numero
                    <input
                      disabled={clientDraft.useRegisteredAddressForDelivery}
                      value={clientDraft.deliveryAddressNumber}
                      onChange={(event) => setClientDraft((current) => ({ ...current, deliveryAddressNumber: event.target.value }))}
                    />
                  </label>
                  <label className="client-span-2">
                    Complemento
                    <input
                      disabled={clientDraft.useRegisteredAddressForDelivery}
                      value={clientDraft.deliveryAddressComplement}
                      onChange={(event) => setClientDraft((current) => ({ ...current, deliveryAddressComplement: event.target.value }))}
                    />
                  </label>
                  <label className="client-span-2">
                    Bairro
                    <input
                      disabled={clientDraft.useRegisteredAddressForDelivery}
                      value={clientDraft.deliveryNeighborhood}
                      onChange={(event) => setClientDraft((current) => ({ ...current, deliveryNeighborhood: event.target.value }))}
                    />
                  </label>
                  <label>
                    Cidade
                    <input
                      disabled={clientDraft.useRegisteredAddressForDelivery}
                      value={clientDraft.deliveryCity}
                      onChange={(event) => setClientDraft((current) => ({ ...current, deliveryCity: event.target.value }))}
                    />
                  </label>
                  <label>
                    UF
                    <input
                      disabled={clientDraft.useRegisteredAddressForDelivery}
                      value={clientDraft.deliveryStateCode}
                      onChange={(event) =>
                        setClientDraft((current) => ({ ...current, deliveryStateCode: event.target.value.toUpperCase() }))
                      }
                    />
                  </label>
                </div>

                <div className="client-section-bar">RELACIONAMENTO COMERCIAL</div>
                <div className="client-sheet-grid">
                  <label>
                    Consultor
                    <input value={clientDraft.consultantName} onChange={(event) => setClientDraft((current) => ({ ...current, consultantName: event.target.value }))} />
                  </label>
                  <label className="client-span-2">
                    Arquiteto
                    <input value={clientDraft.architectName} onChange={(event) => setClientDraft((current) => ({ ...current, architectName: event.target.value }))} />
                  </label>
                  <label>
                    Origem
                    <input value={clientDraft.origin} onChange={(event) => setClientDraft((current) => ({ ...current, origin: event.target.value }))} />
                  </label>
                </div>

                <div className="modal-footer">
                  <button type="button" className="primary-button" disabled={isCreatingClient} onClick={createClientFromModal}>
                    {isCreatingClient ? "Cadastrando..." : "Cadastrar e usar"}
                  </button>
                </div>
              </div>
            )}
          </section>
        </div>
      )}

      <section className="panel">
        <div className="section-heading">
          <div>
            <p className="eyebrow">Commercial and finance queue</p>
            <h2>Quotes</h2>
          </div>
          <span className="pill warning">{workspace?.queueStage ?? "No quote selected"}</span>
        </div>

        <div className="quote-queue-grid">
          {groupedQuotes.map((queue) => (
            <section key={queue.id} className="quote-queue-section">
              <div className="section-heading compact">
                <div>
                  <h3>{queue.title}</h3>
                  <p>{queue.description}</p>
                </div>
                <span className="pill">{queue.items.length}</span>
              </div>

              <div className="quote-queue-list">
                {queue.items.length === 0 && (
                  <div className="quote-queue-empty">
                    <strong>No quotes here</strong>
                    <span>This queue is currently empty.</span>
                  </div>
                )}

                {queue.items.map((quote) => (
                  <button
                    key={quote.id}
                    type="button"
                    className={quote.id === selectedQuoteId ? "quote-queue-card active" : "quote-queue-card"}
                    onClick={() => setSelectedQuoteId(quote.id)}
                  >
                    <div className="quote-queue-card-header">
                      <strong>{quote.quoteNumber}</strong>
                      <span>{formatCurrency(quote.totalAmount)}</span>
                    </div>
                    <span>{quote.clientName}</span>
                    <div className="quote-queue-meta">
                      <span>{quote.status}</span>
                      <span>{quote.probability}</span>
                      <span>{quote.closingTimeframe}</span>
                    </div>
                    <div className="quote-queue-meta">
                      <span>Data {formatDate(quote.quoteDate)}</span>
                      <span>Valid {formatDate(quote.validUntil)}</span>
                      <span>{formatRelativeDays(quote.validUntil)}</span>
                    </div>
                    {quote.orderNumber && <span className="pill success">{quote.orderNumber}</span>}
                  </button>
                ))}
              </div>
            </section>
          ))}
        </div>
      </section>

      {!workspace && (
        <section className="panel">
          <strong>No quote loaded</strong>
          <span>Select a quote to continue the workflow.</span>
        </section>
      )}

      {workspace && (
        <div className="workspace-grid">
          <section className="panel">
            <p className="eyebrow">Quote workspace</p>
            <h3>{workspace.quoteNumber}</h3>

            <div className="summary-grid">
              <div>
                <span>Client</span>
                <strong>{workspace.clientName}</strong>
              </div>
              <div>
                <span>Status</span>
                <strong>{workspace.status}</strong>
              </div>
              <div>
                <span>Queue</span>
                <strong>{workspace.queueStage}</strong>
              </div>
              <div>
                <span>Data</span>
                <strong>{formatDate(workspace.quoteDate)}</strong>
              </div>
              <div>
                <span>Valid until</span>
                <strong>{formatDate(workspace.validUntil)}</strong>
              </div>
              <div>
                <span>Probabilidade</span>
                <strong>{workspace.probability}</strong>
              </div>
              <div>
                <span>Tempo de fechamento</span>
                <strong>{workspace.closingTimeframe}</strong>
              </div>
              <div>
                <span>Order link</span>
                <strong>{workspace.orderNumber ?? "Not created yet"}</strong>
              </div>
            </div>

            <div className="line-item">
              <span>Total quote value</span>
              <strong>{formatCurrency(workspace.totalAmount)}</strong>
            </div>

            <div className="stack compact">
              {workspace.items.map((item) => (
                <div key={`${item.category}-${item.description}`} className="line-item">
                  <span>
                    {item.description} - {item.category}
                  </span>
                  <strong>{formatCurrency(item.totalPrice)}</strong>
                </div>
              ))}
            </div>
          </section>

          <section className="panel accent-panel">
            <p className="eyebrow">Finance gate</p>
            <h3>Approval, terms, and release to operations</h3>

            <div className="summary-grid">
              <div>
                <span>Client link</span>
                <strong>{workspace.clientId ? "Linked" : "Pending"}</strong>
              </div>
              <div>
                <span>Payment terms</span>
                <strong>{workspace.paymentTermsConfirmed ? "Confirmed" : "Pending"}</strong>
              </div>
              <div>
                <span>Receivables</span>
                <strong>{workspace.receivablesGenerated ? "Generated" : "Pending"}</strong>
              </div>
              <div>
                <span>Operations release</span>
                <strong>{workspace.orderNumber ?? "Waiting"}</strong>
              </div>
            </div>

            <div className="form-grid">
              <label>
                Entry amount
                <input
                  value={state.entryAmount}
                  onChange={(event) => setState((current) => ({ ...current, entryAmount: event.target.value }))}
                />
              </label>
              <label>
                Installments
                <input
                  value={state.installmentCount}
                  onChange={(event) => setState((current) => ({ ...current, installmentCount: event.target.value }))}
                />
              </label>
              <label>
                First due date
                <input
                  type="date"
                  value={state.firstDueDate}
                  onChange={(event) => setState((current) => ({ ...current, firstDueDate: event.target.value }))}
                />
              </label>
              <label>
                Expected delivery date
                <input
                  type="date"
                  value={state.expectedDeliveryDate}
                  onChange={(event) => setState((current) => ({ ...current, expectedDeliveryDate: event.target.value }))}
                />
              </label>
            </div>

            <div className="stack compact">
              {workspace.receivables.length > 0 ? (
                workspace.receivables.map((receivable) => (
                  <div key={`${receivable.description}-${receivable.dueDate}`} className="line-item">
                    <span>
                      {receivable.description} - {formatDate(receivable.dueDate)}
                    </span>
                    <strong>{formatCurrency(receivable.amount)}</strong>
                  </div>
                ))
              ) : (
                <div className="card">
                  <strong>No receivables generated yet</strong>
                  <span>This quote stays in finance until payment terms and receivables are defined.</span>
                </div>
              )}
            </div>

            <div className="hero-actions wrap">
              <button
                type="button"
                className="primary-button"
                onClick={approveQuote}
                disabled={isBusy || workspace.status === "Approved" || workspace.status === "Rejected" || workspace.status === "Expired"}
              >
                Approve quote
              </button>
              <button
                type="button"
                className="secondary-button"
                onClick={definePaymentTerms}
                disabled={isBusy || workspace.status !== "Approved"}
              >
                Save payment terms
              </button>
              <button
                type="button"
                className="secondary-button"
                onClick={generateReceivables}
                disabled={isBusy || !workspace.paymentTermsConfirmed || workspace.receivablesGenerated}
              >
                Generate receivables
              </button>
              <button
                type="button"
                className="primary-button"
                onClick={createOrder}
                disabled={isBusy || !workspace.paymentTermsConfirmed || !workspace.receivablesGenerated || Boolean(workspace.orderId)}
              >
                Create order
              </button>
              {workspace.orderId && (
                <button type="button" className="secondary-button" onClick={() => onNavigate("Orders")}>
                  Open orders
                </button>
              )}
            </div>
          </section>
        </div>
      )}

      {state.message && <p className="info-message">{state.message}</p>}
    </div>
  );
}

function createQuoteNumber() {
  const now = new Date();
  const datePart = `${now.getFullYear()}${pad(now.getMonth() + 1)}${pad(now.getDate())}`;
  const timePart = `${pad(now.getHours())}${pad(now.getMinutes())}`;
  return `ORC-${datePart}-${timePart}`;
}

function dateInputValue(offsetDays = 0) {
  const date = new Date();
  date.setDate(date.getDate() + offsetDays);
  const offset = date.getTimezoneOffset();
  return new Date(date.getTime() - offset * 60_000).toISOString().slice(0, 10);
}

function addDaysToDateInput(value: string, days: number) {
  const date = new Date(`${value}T00:00:00`);
  date.setDate(date.getDate() + days);
  const offset = date.getTimezoneOffset();
  return new Date(date.getTime() - offset * 60_000).toISOString().slice(0, 10);
}

function pad(value: number) {
  return value.toString().padStart(2, "0");
}

function serializeAddress(address: {
  zipCode: string;
  streetAddress: string;
  addressNumber: string;
  addressComplement: string;
  neighborhood: string;
  city: string;
  stateCode: string;
}) {
  const lineOne = [address.zipCode ? `CEP ${address.zipCode}` : "", address.streetAddress, address.addressNumber ? `Nº ${address.addressNumber}` : ""]
    .filter(Boolean)
    .join(" - ");
  const lineTwo = [address.addressComplement, address.neighborhood, [address.city, address.stateCode].filter(Boolean).join(" / ")]
    .filter(Boolean)
    .join(" - ");
  return [lineOne, lineTwo].filter(Boolean).join(" | ");
}

function formatBrazilianPhoneInput(value: string) {
  const digits = value.replace(/\D/g, "").slice(0, 13);
  if (!digits) {
    return "";
  }

  if (digits.startsWith("55") && digits.length > 2) {
    return `+55 ${formatLocalPhone(digits.slice(2))}`.trim();
  }

  return formatLocalPhone(digits);
}

function formatBrazilianDocumentInput(value: string) {
  const digits = value.replace(/\D/g, "").slice(0, 14);
  if (!digits) {
    return "";
  }

  if (digits.length <= 11) {
    return formatCpfInput(digits);
  }

  return formatCnpjInput(digits);
}

function formatCpfInput(digits: string) {
  if (digits.length <= 3) {
    return digits;
  }

  if (digits.length <= 6) {
    return `${digits.slice(0, 3)}.${digits.slice(3)}`;
  }

  if (digits.length <= 9) {
    return `${digits.slice(0, 3)}.${digits.slice(3, 6)}.${digits.slice(6)}`;
  }

  return `${digits.slice(0, 3)}.${digits.slice(3, 6)}.${digits.slice(6, 9)}-${digits.slice(9, 11)}`;
}

function formatCnpjInput(digits: string) {
  if (digits.length <= 2) {
    return digits;
  }

  if (digits.length <= 5) {
    return `${digits.slice(0, 2)}.${digits.slice(2)}`;
  }

  if (digits.length <= 8) {
    return `${digits.slice(0, 2)}.${digits.slice(2, 5)}.${digits.slice(5)}`;
  }

  if (digits.length <= 12) {
    return `${digits.slice(0, 2)}.${digits.slice(2, 5)}.${digits.slice(5, 8)}/${digits.slice(8)}`;
  }

  return `${digits.slice(0, 2)}.${digits.slice(2, 5)}.${digits.slice(5, 8)}/${digits.slice(8, 12)}-${digits.slice(12, 14)}`;
}

function formatLocalPhone(digits: string) {
  if (digits.length <= 2) {
    return `(${digits}`;
  }

  const ddd = digits.slice(0, 2);
  const local = digits.slice(2);

  if (local.length <= 4) {
    return `(${ddd}) ${local}`;
  }

  if (local.length <= 8) {
    return `(${ddd}) ${local.slice(0, 4)}-${local.slice(4)}`;
  }

  return `(${ddd}) ${local.slice(0, 5)}-${local.slice(5, 9)}`;
}

function splitDateInput(value: string) {
  if (!value) {
    return { day: "", month: "", year: "" };
  }

  const [year, month, day] = value.split("-");
  return {
    day: day ?? "",
    month: month ?? "",
    year: year ?? ""
  };
}

async function post<T = void>(path: string, body?: unknown): Promise<T> {
  const response = await fetch(`${API_BASE_URL}${path}`, {
    method: "POST",
    headers: body ? { "Content-Type": "application/json" } : undefined,
    body: body ? JSON.stringify(body) : undefined
  });

  if (!response.ok) {
    throw new Error(await response.text());
  }

  return response.status === 204 ? (undefined as T) : ((await response.json()) as T);
}

async function put<T = void>(path: string, body: unknown): Promise<T> {
  const response = await fetch(`${API_BASE_URL}${path}`, {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(body)
  });

  if (!response.ok) {
    throw new Error(await response.text());
  }

  return (await response.json()) as T;
}
