# Hi, I'm Pratik Jagzap

**Software Engineer | Backend Engineering | AI Engineering**

I build scalable backend systems and AI-powered applications with Python, FastAPI, Django REST Framework, PostgreSQL, Redis, and modern LLM/RAG workflows. My work focuses on production-ready APIs, distributed task processing, workflow orchestration, vector search, and reliable AI systems.

Based in Bengaluru, India  
Email: [pratikjagzap530@gmail.com](mailto:pratikjagzap530@gmail.com)  
LinkedIn: [linkedin.com/in/pratikjagzap](https://linkedin.com/in/pratikjagzap)  
GitHub: [github.com/Devilthelegend](https://github.com/Devilthelegend)

---

## About Me

- Software Engineer with experience at Cisco building scalable backend systems and AI-powered applications.
- Strong in Python backend development using FastAPI, Django REST Framework, REST APIs, Celery, and async processing.
- Hands-on with PostgreSQL, MySQL, Redis, SQLite, vector search, embeddings, and RAG-based LLM applications.
- Interested in distributed systems, task queues, workflow orchestration, system design, and AI engineering.
- Active open-source contributor with merged work in a production repository with 19.5K+ GitHub stars.

---

## Technical Skills

**Languages:** Python, C++, SQL  
**Backend:** FastAPI, Django REST Framework, RESTful APIs, Celery, JWT, RBAC  
**Databases:** PostgreSQL, MySQL, Redis, SQLite, Qdrant, pgvector, vector search  
**Distributed Systems:** Task queues, async processing, caching, workflow orchestration, concurrency, DAG scheduling  
**AI Engineering:** RAG pipelines, LLM integration, agentic workflows, Hugging Face, OpenAI API  
**Cloud & DevOps:** AWS EC2, Docker, CI/CD, Git  
**CS Fundamentals:** Data Structures & Algorithms, OOP, System Design, Low-Level Design, Unit/Regression Testing

---

## Featured Projects

### [NexusAI - Multi-Tenant AI Knowledge Platform](https://github.com/Devilthelegend/Nexus-ai-)

**Tech:** Python, FastAPI, PostgreSQL, Redis, Celery, Qdrant, Vector RAG, LLMs, Docker

- Built a multi-tenant AI knowledge platform that returns document-grounded answers with citations using hybrid RAG, streaming chat, and tool-using agents.
- Designed asynchronous document ingestion for extraction, chunking, embedding, indexing, idempotent checksums, and failed-document replay.
- Implemented hybrid retrieval with dense and keyword search, Reciprocal Rank Fusion, reranking, token-budgeting, inline citations, and workspace-scoped semantic caching.
- Engineered agent workflows with tool execution, memory management, authentication, observability, and full audit trails.

### [Taskk-Queue - Distributed Task Queue](https://github.com/Devilthelegend/Taskk-Queue)

**Tech:** Python, Redis, Lua, Docker

- Built a distributed asynchronous task queue from scratch with priority scheduling, delayed execution, exponential-backoff retries, dead-letter queues, and horizontal worker concurrency.
- Implemented atomic dequeue using Redis and Lua scripts to prevent double delivery.
- Added idempotent enqueueing, worker heartbeats, and operational metrics.
- Sustained 120 tasks/sec across 10,000+ tasks with 5 concurrent workers and recovered 97% of tasks under 30% simulated failures.

### [FlowSync - Workflow Orchestration Engine](https://github.com/Devilthelegend/Flowsync)

**Tech:** Python, FastAPI, PostgreSQL, SQLAlchemy

- Designed a durable workflow orchestration engine that executes business processes as DAGs with sequential and parallel steps, conditional branching, retries, and checkpoint recovery.
- Built a PostgreSQL-backed job queue using `SELECT ... FOR UPDATE SKIP LOCKED` for distributed coordination.
- Validated DAGs with Kahn's topological sort for cycle detection.
- Exposed REST APIs with manual, webhook, and cron triggers.

---

## Experience

### Cisco Systems - Software Engineer Apprentice

**Bengaluru, India | Aug 2025 - Present**

- Designed and built an end-to-end backend document-processing pipeline for ingestion, chunking, embedding generation, vector indexing, and keyword reranking.
- Built a provider-agnostic LLM inference layer with retry logic, exponential backoff, failure isolation, and Redis caching for high-traffic ML endpoints.
- Developed an event-driven workflow orchestration service with stateful multi-step execution, tool orchestration, and memory management for document Q&A automation.
- Contributed across code review, unit/regression testing, debugging, deployment, and platform reliability improvements.

### QSpiders - Python Backend Intern

**India | Jun 2024 - Dec 2024**

- Designed and shipped 15+ Django REST APIs with validation, serialization, and structured exception handling.
- Containerized services with Docker and deployed to AWS EC2.
- Improved API response times by 30% through endpoint profiling, PostgreSQL query-plan rewrites, and composite indexes.
- Reduced code duplication by 40% through modular service refactoring.

---

## Open Source

### [Code-Review-Graph](https://github.com/tirth8205/code-review-graph) - Merged Contributor

- [PR #287](https://github.com/tirth8205/code-review-graph/pull/287): Resolved a CLI startup failure by redesigning environment detection across Poetry and uv virtual environments; added 15 regression tests.
- [PR #527](https://github.com/tirth8205/code-review-graph/pull/527): Fixed a silent graph-traversal bug that produced incorrect edge direction across 5 call sites; added 3 regression tests.
- [PR #529](https://github.com/tirth8205/code-review-graph/pull/529): Fixed a production crash from nested SQLite transaction starts by extracting a shared transaction guard.

---

## Education

**B.Tech in Computer Engineering**  
Sanjivani College of Engineering, Kopargaon  
**CGPA:** 7.76/10

Relevant coursework: Data Structures & Algorithms, Operating Systems, Distributed Systems, Database Systems, Machine Learning

---

## Achievements

- Ranked in the top 5% globally in LeetCode contests.
- Solved 400+ problems across graphs, trees, dynamic programming, and advanced algorithmic patterns.
- Qualified for Round 2 of the Flipkart Bengaluru Traffic Management Challenge.
- Google Cloud Fundamentals: Core Infrastructure certified through Google Cloud Skills Boost.

---

## Let's Connect

I'm open to software engineering, backend engineering, and AI engineering opportunities where I can build reliable systems that solve real product problems.
