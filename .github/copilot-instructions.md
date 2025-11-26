# Instruções para Agentes de IA - Aluguel Imobiliário App

## 🏢 Visão Geral do Projeto

**Aluguel** é um aplicativo Angular 21 (standalone) para gerenciamento de aluguel de imóveis. Funciona com arquitetura em camadas:
- **Modelos**: TypeScript interfaces (`src/app/models/`)
- **Serviços**: RxJS Observables com dados mockados (`src/app/services/`)
- **Componentes**: Standalone components com template inline (`src/app/components/`)
- **Rotas**: Roteamento simples definido em `app.routes.ts`

## 🏗️ Arquitetura e Estrutura

### Camada de Modelos (`src/app/models/`)

Define os tipos de dados principais:
- **Property**: Imóvel com endereço, preço, comodidades e status (available|rented|maintenance)
- **User**: Usuário com role (owner|tenant|admin)
- **Lease**: Contrato de aluguel conectando imóvel+locatário+proprietário
- **Payment**: Registro de pagamentos com status (pending|paid|overdue|cancelled)

```typescript
// Exemplo de uso
import { Property, User, Lease } from '@/models';
```

### Camada de Serviços (`src/app/services/`)

**Padrão**: Cada serviço expõe um stream RxJS (`property$`, `leases$`, etc) via `BehaviorSubject` e métodos que retornam `Observable`.

**PropertyService**:
- `getProperties()`: Lista todos
- `getPropertyById(id)`: Detalhe
- `filterProperties(filter)`: Busca com filtros (preço, quartos, cidade)
- `createProperty()`, `updateProperty()`, `deleteProperty()`

**UserService**:
- `getCurrentUser$()`: Usuário autenticado
- `getUsers()`, `getUserById()`: CRUD básico

**LeaseService**:
- `getLeasesByTenant(id)`, `getLeasesByOwner(id)`: Filtros de negócio
- `getPaymentsByLease(id)`: Pagamentos associados

### Camada de Componentes (`src/app/components/`)

**Padrão**: Standalone components com injeção via `inject()` (Angular 21+), não constructors.

**PropertyListComponent** (`property-list.component.ts`):
- Exibe grid de imóveis
- Integra PropertyService via `property$ = this.propertyService.getProperties()`
- Template usa `*ngFor` com `async` pipe
- Links para detalhes em `/properties/:id`

**PropertyDetailComponent** (`property-detail.component.ts`):
- Rota parametrizada: `route.params.pipe(switchMap(...))`
- Exibe info completa + comodidades
- Botões de ação (Solicitar Visita, Alugar)

## 🔄 Fluxos de Dados

### 1. Listar Imóveis
```
PropertyListComponent
  → PropertyService.getProperties() [BehaviorSubject stream]
  → Template: properties$ | async
  → PropertyCard x N
```

### 2. Ver Detalhes
```
Route param :id
  → PropertyDetailComponent.ngOnInit()
  → route.params.pipe(switchMap(...PropertyService.getPropertyById()))
  → Renderizar Property com Address, amenities
```

### 3. Criar/Editar (futuro)
```
ReactiveForm (FormBuilder)
  → PropertyService.createProperty()
  → BehaviorSubject.next() [broadcast para subscribers]
```

## 💡 Padrões e Convenções

### 1. **Observables em Componentes**
- **Sempre nomeie com `$`**: `properties$`, `currentUser$`
- **Use `async` pipe em templates**: Evita unsubscribe manual
- **Injeção com `inject()`**: `private service = inject(ServiceClass);`

### 2. **Standalone Components**
```typescript
@Component({
  selector: 'app-xxx',
  standalone: true,
  imports: [CommonModule, RouterLink, ...], // OBRIGATÓRIO
  template: `...`,
  styles: [`...`]
})
```

### 3. **Serviços com Mock Data**
- `mockProperties: Property[]` declarado primeiro (antes de BehaviorSubject)
- Métodos CRUD modificam array e chamam `.next()` para notificar
- **Sem HttpClient**: Prepare código para backend com Observables

### 4. **Roteamento**
- Paths: `/properties` (lista), `/properties/:id` (detalhe)
- Redirect raiz para `/properties`
- Use `RouterLink` nos templates, nunca navegação direta

### 5. **Nomes de Arquivos**
- Componentes: `*.component.ts` (ex: `property-list.component.ts`)
- Serviços: `*.service.ts` (ex: `property.service.ts`)
- Modelos: `*.model.ts` (ex: `property.model.ts`)

## 🛠️ Tarefas Comuns para Agentes de IA

### Adicionar Nova Funcionalidade
1. **Define modelo** em `src/app/models/novo.model.ts`
2. **Crie serviço** em `src/app/services/novo.service.ts`
3. **Implemente componente** em `src/app/components/novo.component.ts`
4. **Registre rota** em `app.routes.ts`
5. **Importe em `index.ts`** para fácil acesso

### Estender PropertyService
```typescript
// Em property.service.ts
searchByCity(city: string): Observable<Property[]> {
  return new Observable(observer => {
    const filtered = this.mockProperties.filter(p => 
      p.address.city === city
    );
    observer.next(filtered);
    observer.complete();
  });
}
```

### Conectar com Backend (futuro)
Remova `mockProperties` e substitua métodos:
```typescript
getProperties(): Observable<Property[]> {
  return this.http.get<Property[]>('/api/properties');
}
```

## 📦 Dependências Principais
- **@angular/core**: Componentes, injeção
- **@angular/router**: Roteamento
- **@angular/forms**: Formulários (ReactiveFormsModule)
- **rxjs**: Observables, operadores
- **@angular/common**: CommonModule, AsyncPipe

## 🧪 Build e Desenvolvimento
```bash
npm install       # Instalar deps
ng serve          # Dev server (http://localhost:4200)
ng build          # Build produção
ng test           # Testes com Vitest
```

## 🚀 Próximas Prioridades
1. **Formulários Reativos**: Property/User forms com validações
2. **Autenticação**: UserService com login/logout
3. **Dashboard**: Analytics de aluguel
4. **Integração Backend**: Substituir mockData por API REST
5. **PWA/Offline**: Cache e sincronização

---

**Dica**: Sempre respeite o fluxo unidirecional de dados (Component → Service → Observable → Template) para manter a arquitetura previsível.
