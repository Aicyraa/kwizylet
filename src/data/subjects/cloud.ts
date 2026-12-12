import type { DeckMeta, QuizQuestion, SubjectMeta } from '../../types/quiz';

const DECKS: DeckMeta[] = [
  { id: 'all', shortLabel: 'All', label: 'All Topics (Weeks 2–4)' },
  { id: 'week-2', shortLabel: 'Wk 2', label: 'Week 2: Cloud Concepts Overview' },
  { id: 'week-3', shortLabel: 'Wk 3', label: 'Week 3: Cloud Economics & Billing' },
  { id: 'week-4', shortLabel: 'Wk 4', label: 'Week 4: Global Infrastructure' },
  { id: 'custom', shortLabel: 'Custom', label: 'Custom Cards' },
];

const CLOUD_QUESTIONS: QuizQuestion[] = [
  // =========================================================
  // WEEK 2: CLOUD CONCEPTS OVERVIEW (14 Questions)
  // =========================================================
  {
    id: 'cloud-w2-q1',
    subjectId: 'cloud',
    deckId: 'week-2',
    type: 'multiple-choice',
    prompt: 'What is cloud computing in simple terms?',
    hint: 'Think about how you get computing power, storage, and databases without buying physical servers.',
    choices: [
      'On-demand delivery of IT resources over the internet with pay-as-you-go pricing',
      'Buying and maintaining your own physical servers inside a company building',
      'Installing software from a USB drive onto a single local desktop computer',
      'Connecting two computers in the same room with an Ethernet cable',
    ],
    correctIndex: 0,
    explanation:
      'Cloud computing is the on-demand delivery of IT resources (compute power, storage, databases) over the internet on a pay-as-you-go basis instead of owning physical servers.',
  },
  {
    id: 'cloud-w2-q2',
    subjectId: 'cloud',
    deckId: 'week-2',
    type: 'identification',
    prompt: 'Which US standards body defined the five essential characteristics of cloud computing?',
    hint: 'Its acronym is NIST.',
    answers: [
      'NIST',
      'National Institute of Standards and Technology',
      'NIST NCCP',
      'National Institute of Standards and Technology Cloud Computing Program',
    ],
    explanation:
      'The National Institute of Standards and Technology (NIST) defined cloud computing and its five essential characteristics.',
  },
  {
    id: 'cloud-w2-q3',
    subjectId: 'cloud',
    deckId: 'week-2',
    type: 'enumeration',
    prompt: 'List the 5 essential characteristics of cloud computing defined by NIST.',
    hint: 'They cover self-service, network access, shared resources, scaling, and metering.',
    items: [
      { label: 'On-Demand Self-Service', aliases: ['on demand self service', 'self-service', 'self service'] },
      { label: 'Broad Network Access', aliases: ['network access'] },
      { label: 'Resource Pooling', aliases: ['group together', 'multi-tenant', 'pooling'] },
      { label: 'Rapid Elasticity', aliases: ['elasticity', 'rapid scaling'] },
      { label: 'Measured Service', aliases: ['pay-per-use', 'pay per use', 'metered service'] },
    ],
    requiredCount: 5,
    explanation:
      'NIST defines five essential cloud characteristics: On-Demand Self-Service, Broad Network Access, Resource Pooling, Rapid Elasticity, and Measured Service.',
  },
  {
    id: 'cloud-w2-q4',
    subjectId: 'cloud',
    deckId: 'week-2',
    type: 'multiple-choice',
    prompt: 'Which NIST characteristic lets an e-commerce site automatically scale up during Black Friday and scale back down afterward?',
    hint: 'Think of something that stretches and shrinks with demand.',
    choices: [
      'Rapid Elasticity',
      'Broad Network Access',
      'On-Demand Self-Service',
      'Resource Pooling',
    ],
    correctIndex: 0,
    explanation:
      'Rapid Elasticity allows cloud resources to scale automatically up or down in response to changes in demand.',
  },
  {
    id: 'cloud-w2-q5',
    subjectId: 'cloud',
    deckId: 'week-2',
    type: 'identification',
    prompt: 'Which NIST characteristic means cloud providers use a multi-tenant model to dynamically share computing resources across multiple customers?',
    hint: 'Think of grouping resources together in a shared pool.',
    answers: ['Resource Pooling', 'Pooling', 'Resource Pooling (Group Together)'],
    explanation:
      'Resource Pooling (multi-tenancy) lets providers dynamically share storage, compute, and other resources across multiple customers.',
  },
  {
    id: 'cloud-w2-q6',
    subjectId: 'cloud',
    deckId: 'week-2',
    type: 'enumeration',
    prompt: 'Name the 3 cloud deployment models.',
    hint: 'One is shared by everyone, one is for a single organization, and one mixes both.',
    items: [
      { label: 'Public Cloud', aliases: ['public'] },
      { label: 'Private Cloud', aliases: ['private'] },
      { label: 'Hybrid Cloud', aliases: ['hybrid'] },
    ],
    requiredCount: 3,
    explanation:
      'The three cloud deployment models are Public Cloud, Private Cloud, and Hybrid Cloud.',
  },
  {
    id: 'cloud-w2-q7',
    subjectId: 'cloud',
    deckId: 'week-2',
    type: 'multiple-choice',
    prompt: 'A bank keeps sensitive customer records in a private cloud while running seasonal web traffic on a public cloud. Which deployment model is this?',
    hint: 'It combines both public and private environments.',
    choices: [
      'Hybrid Cloud',
      'Public Cloud',
      'Private Cloud',
      'Community Cloud',
    ],
    correctIndex: 0,
    explanation:
      'A Hybrid Cloud combines public and private cloud environments, such as using AWS Outposts or Azure Hybrid Cloud.',
  },
  {
    id: 'cloud-w2-q8',
    subjectId: 'cloud',
    deckId: 'week-2',
    type: 'identification',
    prompt: 'Which cloud service category provides virtualized servers, storage, and networking (such as AWS EC2 and Azure Virtual Machines)?',
    hint: 'It stands for Infrastructure as a Service.',
    answers: ['IaaS', 'Infrastructure as a Service'],
    explanation:
      'Infrastructure as a Service (IaaS) provides virtualized computing resources like servers, storage, and networking (e.g., AWS EC2, Google Compute Engine, Azure VMs).',
  },
  {
    id: 'cloud-w2-q9',
    subjectId: 'cloud',
    deckId: 'week-2',
    type: 'identification',
    prompt: 'Which cloud service category gives developers a platform to build and deploy apps without managing the underlying servers (such as AWS Elastic Beanstalk or Google App Engine)?',
    hint: 'It stands for Platform as a Service.',
    answers: ['PaaS', 'Platform as a Service'],
    explanation:
      'Platform as a Service (PaaS) offers a ready-to-use platform for application development without managing the underlying hardware or OS.',
  },
  {
    id: 'cloud-w2-q10',
    subjectId: 'cloud',
    deckId: 'week-2',
    type: 'multiple-choice',
    prompt: 'Which of the following is an example of Software as a Service (SaaS)?',
    hint: 'SaaS delivers finished software applications over the internet.',
    choices: [
      'Google Workspace, Microsoft 365, and Salesforce',
      'AWS EC2 and Google Compute Engine',
      'AWS Elastic Beanstalk and Google App Engine',
      'VMware vCloud and OpenStack Private Cloud',
    ],
    correctIndex: 0,
    explanation:
      'SaaS delivers ready-to-use software over the internet. Examples include Google Workspace, Microsoft 365, and Salesforce.',
  },
  {
    id: 'cloud-w2-q11',
    subjectId: 'cloud',
    deckId: 'week-2',
    type: 'multiple-choice',
    prompt: 'In the evolution of cloud computing, what key technology enabled the shift from the pre-cloud era to the cloud?',
    hint: 'It lets one physical server run multiple virtual machines.',
    choices: [
      'Virtualization and remote hosting',
      'Floppy disks and local area modems',
      'Replacing all networks with manual tape backups',
      'Removing operating systems from servers',
    ],
    correctIndex: 0,
    explanation:
      'Virtualization and remote hosting enabled the shift from on-premise infrastructure to cloud computing, cutting costs and improving scalability.',
  },
  {
    id: 'cloud-w2-q12',
    subjectId: 'cloud',
    deckId: 'week-2',
    type: 'enumeration',
    prompt: 'List the 5 pillars of the AWS Well-Architected Framework.',
    hint: 'They cover protection, operations, uptime, speed, and spending.',
    items: [
      { label: 'Security', aliases: ['security pillar'] },
      { label: 'Operational Excellence', aliases: ['operations'] },
      { label: 'Reliability', aliases: ['reliable'] },
      { label: 'Performance Efficiency', aliases: ['performance'] },
      { label: 'Cost Optimization', aliases: ['cost'] },
    ],
    requiredCount: 5,
    explanation:
      'The five pillars of the AWS Well-Architected Framework are Security, Operational Excellence, Reliability, Performance Efficiency, and Cost Optimization.',
  },
  {
    id: 'cloud-w2-q13',
    subjectId: 'cloud',
    deckId: 'week-2',
    type: 'multiple-choice',
    prompt: 'Which benefit of cloud computing ensures security patches and new features are applied by the provider without downtime?',
    hint: 'Your IT staff no longer has to patch servers manually.',
    choices: [
      'Automatic Updates and Maintenance',
      'Broad Network Access',
      'Measured Service',
      'Resource Pooling',
    ],
    correctIndex: 0,
    explanation:
      'Automatic Updates and Maintenance means the cloud provider handles software updates and security patches, reducing IT staff workload and downtime.',
  },
  {
    id: 'cloud-w2-q14',
    subjectId: 'cloud',
    deckId: 'week-2',
    type: 'identification',
    prompt: 'What do you call the practice of designing and implementing cloud solutions that align with business goals and technical requirements?',
    hint: 'Think of building a blueprint for cloud systems.',
    answers: ['Cloud Architecting', 'Architecting'],
    explanation:
      'Cloud Architecting is the practice of designing and implementing cloud solutions that meet business goals and technical requirements.',
  },

  // =========================================================
  // WEEK 3: CLOUD ECONOMICS AND BILLING (14 Questions)
  // =========================================================
  {
    id: 'cloud-w3-q1',
    subjectId: 'cloud',
    deckId: 'week-3',
    type: 'multiple-choice',
    prompt: 'How does cloud computing change IT spending from CapEx to OpEx?',
    hint: 'Compare buying a data center upfront versus renting resources as you need them.',
    choices: [
      'It shifts from upfront Capital Expense (CapEx) on hardware to Operational Expense (OpEx) of renting resources as needed',
      'It requires paying for 10 years of physical servers before launching any app',
      'It eliminates all monthly operational costs by requiring hardware ownership',
      'It converts software licenses into physical real estate assets',
    ],
    correctIndex: 0,
    explanation:
      'Cloud shifts costs from CapEx (building and maintaining physical infrastructure) to OpEx (renting compute, storage, and networking as needed).',
  },
  {
    id: 'cloud-w3-q2',
    subjectId: 'cloud',
    deckId: 'week-3',
    type: 'enumeration',
    prompt: 'List the 6 factors that can affect OpEx costs in Azure.',
    hint: 'Think about what you deploy, how much you use, cleanup, location, plan type, and third-party add-ons.',
    items: [
      { label: 'Resource type', aliases: ['resource'] },
      { label: 'Consumption', aliases: ['usage'] },
      { label: 'Maintenance', aliases: ['cleanup'] },
      { label: 'Geography', aliases: ['region', 'location'] },
      { label: 'Subscription type', aliases: ['subscription'] },
      { label: 'Azure Marketplace', aliases: ['marketplace'] },
    ],
    requiredCount: 6,
    explanation:
      'The six factors affecting Azure OpEx costs are Resource type, Consumption, Maintenance, Geography, Subscription type, and Azure Marketplace.',
  },
  {
    id: 'cloud-w3-q3',
    subjectId: 'cloud',
    deckId: 'week-3',
    type: 'multiple-choice',
    prompt: 'How much can you save by committing to reserved capacity (1 or 3 years) instead of paying purely pay-as-you-go?',
    hint: 'The slides mention a maximum discount percentage for reserved resources.',
    choices: [
      'Up to 72 percent',
      'Up to 10 percent',
      'Exactly 5 percent',
      '100 percent free forever',
    ],
    correctIndex: 0,
    explanation:
      'Committing to reserved resources for 1 or 3 years can provide discounts of up to 72 percent, while pay-as-you-go covers any sudden demand surges.',
  },
  {
    id: 'cloud-w3-q4',
    subjectId: 'cloud',
    deckId: 'week-3',
    type: 'multiple-choice',
    prompt: 'Why is maintenance important for controlling cloud costs after deleting a virtual machine (VM)?',
    hint: 'Deleting a VM does not always delete everything attached to it.',
    choices: [
      'Extra resources like attached storage and networking may remain provisioned and keep generating charges',
      'Deleting a VM automatically upgrades all other VMs to a higher tier',
      'Cloud providers charge a permanent penalty fee whenever a VM is deleted',
      'Deleted VMs keep running at full CPU speed in the background',
    ],
    correctIndex: 0,
    explanation:
      'When you deprovision a VM, attached storage and networking resources may not be removed automatically. Cleaning up unused resources controls costs.',
  },
  {
    id: 'cloud-w3-q5',
    subjectId: 'cloud',
    deckId: 'week-3',
    type: 'multiple-choice',
    prompt: 'In Azure network traffic billing, what is a "billing zone"?',
    hint: 'Outbound data transfer pricing depends on these groupings.',
    choices: [
      'A geographical grouping of Azure regions used to price outbound data transfers',
      'A 24-hour time window when all data transfers are free',
      'A physical cable connecting two racks inside one data center',
      'A type of virtual machine firewall rule',
    ],
    correctIndex: 0,
    explanation:
      'A zone is a geographical grouping of Azure regions for billing purposes. Some inbound data transfers are free, while outbound transfers are priced by zone.',
  },
  {
    id: 'cloud-w3-q6',
    subjectId: 'cloud',
    deckId: 'week-3',
    type: 'identification',
    prompt: 'Which tool gives you an estimated cost for provisioning individual resources or building a new solution in Azure?',
    hint: 'Do not confuse it with the TCO Calculator.',
    answers: ['Pricing Calculator', 'Azure Pricing Calculator', 'Pricing calculator'],
    explanation:
      'The Azure Pricing Calculator estimates the cost of provisioning Azure resources, individual services, or example scenarios.',
  },
  {
    id: 'cloud-w3-q7',
    subjectId: 'cloud',
    deckId: 'week-3',
    type: 'identification',
    prompt: 'Which calculator compares the cost of running your current on-premises infrastructure against running the same workload in Azure Cloud?',
    hint: 'TCO stands for Total Cost of Ownership.',
    answers: [
      'TCO Calculator',
      'Total Cost of Ownership Calculator',
      'Total Cost of Ownership (TCO) Calculator',
      'TCO',
    ],
    explanation:
      'The Total Cost of Ownership (TCO) Calculator compares your current on-premises costs (servers, databases, storage, outbound traffic) with Azure Cloud.',
  },
  {
    id: 'cloud-w3-q8',
    subjectId: 'cloud',
    deckId: 'week-3',
    type: 'multiple-choice',
    prompt: 'What is the purpose of Cost Analysis inside Azure Cost Management?',
    hint: 'It helps you visually explore and track spending trends.',
    choices: [
      'Provides a visual breakdown of organizational costs by billing cycle, region, or resource to spot spending trends',
      'Automatically purchases Reserved Instances without user approval',
      'Encrypts virtual machine hard drives before deployment',
      'Installs third-party firewall appliances from the marketplace',
    ],
    correctIndex: 0,
    explanation:
      'Cost Analysis is a subset of Cost Management that visually displays costs by billing cycle, region, or resource and tracks accumulated spending against a budget.',
  },
  {
    id: 'cloud-w3-q9',
    subjectId: 'cloud',
    deckId: 'week-3',
    type: 'enumeration',
    prompt: 'Name the 3 types of Cost Alerts in Azure Cost Management.',
    hint: 'They track spending limits, monetary credits, and department quotas.',
    items: [
      { label: 'Budget alerts', aliases: ['budget alert', 'budget'] },
      { label: 'Credit alerts', aliases: ['credit alert', 'credit'] },
      { label: 'Department spending quota alerts', aliases: ['department quota alerts', 'quota alerts', 'department spending quota'] },
    ],
    requiredCount: 3,
    explanation:
      'The three Cost Alert types are Budget alerts, Credit alerts, and Department spending quota alerts.',
  },
  {
    id: 'cloud-w3-q10',
    subjectId: 'cloud',
    deckId: 'week-3',
    type: 'identification',
    prompt: 'Which Azure service identifies cost-saving opportunities such as underutilized VMs, unused network resources, and Reserved Instance recommendations?',
    hint: 'Think of a service that gives you advice on optimizing Azure.',
    answers: ['Azure Advisor', 'Advisor'],
    explanation:
      'Azure Advisor recommends cost savings like resizing or shutting down underutilized VMs, buying Reserved Instances, removing unused network resources, and right-sizing databases.',
  },
  {
    id: 'cloud-w3-q11',
    subjectId: 'cloud',
    deckId: 'week-3',
    type: 'multiple-choice',
    prompt: 'Which recommendation is NOT one of Azure Advisor\'s cost-saving suggestions covered in Week 3?',
    hint: 'Azure Advisor focuses on VMs, RIs, unused network resources, and databases.',
    choices: [
      'Buying physical servers to replace all cloud regions',
      'Shutting down or resizing underutilized virtual machines',
      'Purchasing Reserved Instances (RIs) for long-running VMs',
      'Removing unused ExpressRoute circuits, virtual network gateways, or public IPs',
    ],
    correctIndex: 0,
    explanation:
      'Azure Advisor recommends resizing/shutting down underutilized VMs, purchasing RIs, removing unused network resources, and right-sizing MariaDB/MySQL/PostgreSQL databases.',
  },
  {
    id: 'cloud-w3-q12',
    subjectId: 'cloud',
    deckId: 'week-3',
    type: 'identification',
    prompt: 'What metadata labels can you attach to cloud resources to help with cost tracking, governance, and resource management?',
    hint: 'They are key-value metadata labels.',
    answers: ['Tags', 'Resource tags', 'Resource Tags'],
    explanation:
      'Resource tags provide metadata about resources for cost management, operations, security, governance, compliance, and automation.',
  },
  {
    id: 'cloud-w3-q13',
    subjectId: 'cloud',
    deckId: 'week-3',
    type: 'multiple-choice',
    prompt: 'True or False: Resources in Azure automatically inherit tags from their parent subscription or resource group.',
    hint: 'Think about how custom tagging schemas work at different levels.',
    choices: [
      'False — resources do not inherit tags from subscriptions or resource groups',
      'True — every resource automatically copies all tags from its subscription',
      'True — only virtual machines inherit tags, while storage does not',
      'False — tags can only be applied at the subscription level',
    ],
    correctIndex: 0,
    explanation:
      'Resources do NOT inherit tags from subscriptions or resource groups, though Azure Policy can be used to enforce or reapply tagging rules.',
  },
  {
    id: 'cloud-w3-q14',
    subjectId: 'cloud',
    deckId: 'week-3',
    type: 'multiple-choice',
    prompt: 'What does an Azure Marketplace purchase charge you for?',
    hint: 'Third-party vendors build and maintain these solutions on Azure.',
    choices: [
      'Both the Azure services you use and the third-party vendor\'s software or expertise',
      'Only the Azure electricity bill with zero vendor fees',
      'A one-time hardware shipping fee',
      'Free unlimited virtual machines with no compliance checks',
    ],
    correctIndex: 0,
    explanation:
      'Azure Marketplace offers certified third-party solutions; you pay for both the underlying Azure services and the third-party vendor\'s pricing.',
  },

  // =========================================================
  // WEEK 4: GLOBAL INFRASTRUCTURE OVERVIEW (14 Questions)
  // =========================================================
  {
    id: 'cloud-w4-q1',
    subjectId: 'cloud',
    deckId: 'week-4',
    type: 'identification',
    prompt: 'What do you call running a computer system as a virtual instance in a layer separate from the physical hardware?',
    hint: 'It lets multiple guest operating systems run on one host machine.',
    answers: ['Virtualization'],
    explanation:
      'Virtualization separates the guest operating system and apps from the physical hardware and host OS, making them act like separate computers.',
  },
  {
    id: 'cloud-w4-q2',
    subjectId: 'cloud',
    deckId: 'week-4',
    type: 'enumeration',
    prompt: 'List the 3 main parts that global cloud infrastructure is divided into.',
    hint: 'Think from largest geographic area down to local caching points.',
    items: [
      { label: 'Regions', aliases: ['region'] },
      { label: 'Availability Zones', aliases: ['az', 'azs', 'availability zone'] },
      { label: 'Edge Locations', aliases: ['edge location', 'edge'] },
    ],
    requiredCount: 3,
    explanation:
      'Global cloud infrastructure is divided into Regions, Availability Zones (AZs), and Edge Locations.',
  },
  {
    id: 'cloud-w4-q3',
    subjectId: 'cloud',
    deckId: 'week-4',
    type: 'multiple-choice',
    prompt: 'What is a Cloud Region?',
    hint: 'Examples include AWS us-east-1 (N. Virginia) and Azure East US.',
    choices: [
      'A geographical area containing multiple isolated data centers with independent power, cooling, and networking',
      'A single physical server rack inside an office closet',
      'A small caching server used only for DNS lookups',
      'A software firewall running on a user\'s laptop',
    ],
    correctIndex: 0,
    explanation:
      'A Region is a geographical area with multiple data centers, physically separate with independent power, cooling, and networking.',
  },
  {
    id: 'cloud-w4-q4',
    subjectId: 'cloud',
    deckId: 'week-4',
    type: 'identification',
    prompt: 'What consists of one or more data centers within a region, each with independent power, cooling, and networking for fault tolerance?',
    hint: 'Examples in AWS US East include us-east-1a, us-east-1b, and us-east-1c.',
    answers: ['Availability Zone', 'Availability Zones', 'AZ', 'AZs'],
    explanation:
      'An Availability Zone (AZ) is one or more data centers inside a region with independent power, cooling, and networking to provide redundancy and high availability.',
  },
  {
    id: 'cloud-w4-q5',
    subjectId: 'cloud',
    deckId: 'week-4',
    type: 'identification',
    prompt: 'Which smaller data centers cache static and dynamic content closer to end-users to power CDNs like AWS CloudFront and Azure Front Door?',
    hint: 'They sit at the "edge" of the network near users.',
    answers: ['Edge Locations', 'Edge Location', 'Edge PoPs'],
    explanation:
      'Edge Locations are smaller data centers that cache content geographically closer to users, reducing latency for CDNs.',
  },
  {
    id: 'cloud-w4-q6',
    subjectId: 'cloud',
    deckId: 'week-4',
    type: 'multiple-choice',
    prompt: 'Why would you choose a cloud Region closest to your customers?',
    hint: 'Distance affects how fast data travels.',
    choices: [
      'To minimize network latency and improve response time',
      'To disable all Availability Zones in that area',
      'To avoid using any virtualization layer',
      'To force all traffic through another continent',
    ],
    correctIndex: 0,
    explanation:
      'Selecting a region closest to your customers minimizes network latency and speeds up response times.',
  },
  {
    id: 'cloud-w4-q7',
    subjectId: 'cloud',
    deckId: 'week-4',
    type: 'enumeration',
    prompt: 'Name the 4 foundational components of cloud infrastructure covered in Week 4.',
    hint: 'Think of wires/switches, physical machines, the abstraction layer, and where data lives.',
    items: [
      { label: 'Network', aliases: ['networking'] },
      { label: 'Hardware', aliases: ['physical hardware'] },
      { label: 'Virtualization', aliases: ['virtual layer'] },
      { label: 'Storage', aliases: ['cloud storage'] },
    ],
    requiredCount: 4,
    explanation:
      'The four foundational cloud infrastructure components in Week 4 are Network, Hardware, Virtualization, and Storage.',
  },
  {
    id: 'cloud-w4-q8',
    subjectId: 'cloud',
    deckId: 'week-4',
    type: 'enumeration',
    prompt: 'List the 5 basic requirements for effective cloud infrastructure management.',
    hint: 'They cover services, uptime/security, legacy tools, user/dev interfaces, and monitoring.',
    items: [
      { label: 'Service Management', aliases: ['service management'] },
      { label: 'Reliability, Availability, and Security', aliases: ['reliability availability security', 'reliability and security'] },
      { label: 'Data Center Management Tools', aliases: ['data center tools', 'datacenter management tools'] },
      { label: 'Interfaces for Users, Admins, and Developers', aliases: ['interfaces', 'user admin developer interfaces'] },
      { label: 'Reporting and Visibility', aliases: ['reporting', 'visibility', 'monitoring'] },
    ],
    requiredCount: 5,
    explanation:
      'Effective cloud infrastructure management requires Service Management, Reliability/Availability/Security, Data Center Management Tools, Interfaces for Users/Admins/Developers, and Reporting and Visibility.',
  },
  {
    id: 'cloud-w4-q9',
    subjectId: 'cloud',
    deckId: 'week-4',
    type: 'multiple-choice',
    prompt: 'Which set of services belongs to the Compute category in AWS, Azure, and Google Cloud?',
    hint: 'Look for virtual machines, serverless functions, and Kubernetes.',
    choices: [
      'AWS EC2/Lambda/ECS/EKS, Azure VMs/Functions/AKS, Google Compute Engine/Cloud Functions/GKE',
      'AWS S3/EBS/EFS, Azure Blob Storage, Google Cloud Storage',
      'AWS RDS/DynamoDB, Azure SQL/CosmosDB, Google Cloud SQL',
      'AWS IAM/KMS, Azure Active Directory, Google Security Command Center',
    ],
    correctIndex: 0,
    explanation:
      'Compute services include AWS EC2, Lambda, ECS, EKS; Azure Virtual Machines, Azure Functions, AKS; and Google Cloud Compute Engine, Cloud Functions, GKE.',
  },
  {
    id: 'cloud-w4-q10',
    subjectId: 'cloud',
    deckId: 'week-4',
    type: 'multiple-choice',
    prompt: 'Which set of services belongs to the Storage category?',
    hint: 'Look for object, file, and disk storage services.',
    choices: [
      'AWS S3/EBS/EFS, Azure Blob/File/Disk Storage, Google Cloud Storage/Persistent Disks',
      'AWS VPC/Route 53/CloudFront, Azure VNet/DNS/ExpressRoute',
      'AWS RDS/DynamoDB/Aurora, Azure CosmosDB, Google Bigtable',
      'AWS Shield/IAM, Azure Security Center, Google Cloud IAM',
    ],
    correctIndex: 0,
    explanation:
      'Storage services include AWS S3, EBS, EFS; Azure Blob, File, and Disk Storage; and Google Cloud Storage and Persistent Disks.',
  },
  {
    id: 'cloud-w4-q11',
    subjectId: 'cloud',
    deckId: 'week-4',
    type: 'multiple-choice',
    prompt: 'Which AWS, Azure, and Google Cloud services are Networking services?',
    hint: 'Look for virtual networks, DNS, and private/CDN connections.',
    choices: [
      'AWS VPC/Route 53/CloudFront, Azure VNet/Azure DNS/ExpressRoute, Google VPC/Cloud DNS/Cloud CDN',
      'AWS EC2/Lambda, Azure Functions, Google Cloud Functions',
      'AWS S3/EBS, Azure Blob Storage, Google Persistent Disks',
      'AWS RDS/Aurora, Azure SQL, Google Firestore',
    ],
    correctIndex: 0,
    explanation:
      'Networking services include AWS VPC, Route 53, CloudFront; Azure VNet, Azure DNS, ExpressRoute; and Google Cloud VPC, Cloud DNS, Cloud CDN.',
  },
  {
    id: 'cloud-w4-q12',
    subjectId: 'cloud',
    deckId: 'week-4',
    type: 'multiple-choice',
    prompt: 'Which group lists Database services across AWS, Azure, and Google Cloud?',
    hint: 'Look for relational and NoSQL database offerings.',
    choices: [
      'AWS RDS/DynamoDB/Aurora, Azure SQL/CosmosDB, Google Cloud SQL/Bigtable/Firestore',
      'AWS ECS/EKS, Azure AKS, Google GKE',
      'AWS KMS/Shield, Azure Active Directory, Google IAM',
      'AWS EFS/S3, Azure File Storage, Google Cloud Storage',
    ],
    correctIndex: 0,
    explanation:
      'Database services include AWS RDS, DynamoDB, Aurora; Azure SQL and CosmosDB; and Google Cloud SQL, Bigtable, and Firestore.',
  },
  {
    id: 'cloud-w4-q13',
    subjectId: 'cloud',
    deckId: 'week-4',
    type: 'identification',
    prompt: 'Which global cloud consideration ensures data stays in specific regions to obey local privacy laws like GDPR in Europe or CCPA in California?',
    hint: 'Two terms: Data ____ and ____.',
    answers: [
      'Data Sovereignty and Compliance',
      'Data Sovereignty',
      'Compliance',
      'Data sovereignty & compliance',
    ],
    explanation:
      'Data Sovereignty and Compliance ensures cloud deployments follow local data storage laws such as GDPR in Europe and CCPA in California.',
  },
  {
    id: 'cloud-w4-q14',
    subjectId: 'cloud',
    deckId: 'week-4',
    type: 'multiple-choice',
    prompt: 'How do Availability Zones and Regions work together for High Availability and Disaster Recovery?',
    hint: 'AZs protect against single-building failures; Regions protect against wider geographic disasters.',
    choices: [
      'Distributing workloads across multiple AZs prevents local outages, while deploying across multiple Regions protects against wide-area disasters',
      'Putting all backups in a single server rack inside one AZ eliminates the need for Regions',
      'Edge locations replace both Regions and AZs for database backups',
      'Disabling failover keeps data safer during a power outage',
    ],
    correctIndex: 0,
    explanation:
      'Multiple AZs provide redundancy against local hardware or power failures within a region, while multiple Regions protect against large-scale geographic disasters.',
  },
];

export const CLOUD_SUBJECT: SubjectMeta = {
  id: 'cloud',
  code: 'CLOUD',
  name: 'Cloud Computing (CLDCOMP)',
  shortName: 'CLOUD',
  description:
    'Week 2 (Cloud Concepts Overview), Week 3 (Cloud Economics and Billing), and Week 4 (Global Infrastructure Overview)',
  decks: DECKS,
  questions: CLOUD_QUESTIONS,
};
