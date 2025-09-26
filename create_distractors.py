import json
import requests

# Fetch the complete question database
url = "https://api.jsonbin.io/v3/b/68d3d545ae596e708ff9dbae"
response = requests.get(url)
data = response.json()

# Extract the questions from the nested structure
questions_data = data['record']['record']

def create_domain_specific_distractors(question_data):
    """Create 6 domain-specific plausible distractors for each question"""
    domain = question_data['domain']
    question = question_data['question']
    correct_answer = question_data['answer']

    # Domain-specific distractor patterns based on common misconceptions
    distractors = []

    if domain == "Databricks Data Intelligence Platform":
        if "Unity Catalog" in question:
            distractors = [
                "Centralized compute management across all clusters with automatic scaling and resource allocation",
                "A distributed caching layer that stores frequently accessed data in cluster memory for faster queries",
                "An orchestration service for scheduling and managing ETL pipelines across multiple workspaces",
                "A machine learning platform for training and deploying models with automated feature engineering",
                "A real-time streaming engine for processing high-velocity data with sub-second latency guarantees",
                "A data versioning system that tracks schema changes and maintains backward compatibility automatically"
            ]
        elif "Delta Lake" in question or "Delta" in question:
            distractors = [
                "Schema-on-read capabilities and automatic data compression for better storage efficiency",
                "Built-in machine learning model versioning and experiment tracking for reproducible results",
                "Real-time stream processing with exactly-once delivery guarantees and low-latency ingestion",
                "Automatic data partitioning based on query patterns and intelligent query routing",
                "Native support for graph analytics and complex relationship queries across datasets",
                "Columnar compression and predicate pushdown optimization for improved query performance"
            ]
        elif "cluster" in question.lower():
            distractors = [
                "A distributed storage system that replicates data across multiple availability zones for high availability",
                "A serverless compute environment that automatically provisions resources based on query complexity",
                "A container orchestration platform for deploying and scaling microservices-based data applications",
                "A message queuing system for reliable communication between distributed data processing components",
                "A shared metadata catalog that maintains schema definitions and data lineage across workspaces",
                "A load balancing service that distributes incoming requests across multiple processing nodes"
            ]
        elif "workspace" in question.lower():
            distractors = [
                "A distributed file system that provides POSIX-compliant access to cloud storage with caching",
                "A container registry for storing and versioning custom Docker images used in data pipelines",
                "A message broker that enables asynchronous communication between different data processing services",
                "A distributed compute scheduler that optimizes resource allocation across multiple clusters",
                "A data catalog service that automatically discovers and classifies sensitive data for compliance",
                "A stream processing framework that handles complex event processing with stateful operations"
            ]
        else:
            distractors = [
                "A cloud-native data warehouse optimized for OLAP workloads with columnar storage and vectorized execution",
                "A distributed message streaming platform similar to Apache Kafka with built-in schema registry",
                "A serverless analytics service that automatically scales based on query complexity and data volume",
                "A managed Apache Airflow service for orchestrating complex data workflows across hybrid environments",
                "A real-time feature store that serves low-latency ML features with automatic data freshness monitoring",
                "A distributed SQL engine that federates queries across multiple data sources without data movement"
            ]

    elif domain == "Development & Ingestion":
        if "Auto Loader" in question:
            distractors = [
                "A batch processing framework that automatically partitions data based on file size and schema complexity",
                "A managed Apache NiFi service for visual data pipeline design with drag-and-drop transformations",
                "A streaming SQL engine that processes real-time data with windowing and watermarking capabilities",
                "A distributed file system that automatically compresses and deduplicates incoming data files",
                "A change data capture (CDC) tool that monitors database transaction logs for incremental updates",
                "A data quality engine that validates and cleanses data during ingestion with configurable rules"
            ]
        elif "schema" in question.lower():
            distractors = [
                "Automatic data type inference with machine learning-based pattern recognition and validation rules",
                "Compile-time schema validation that prevents runtime errors through static analysis of data pipelines",
                "Schema registry integration that maintains global schema definitions across all data sources",
                "Dynamic schema adaptation that automatically adjusts table structures based on query patterns",
                "Version-controlled schema management with automated migration scripts for backward compatibility",
                "AI-powered schema suggestion that recommends optimal data types based on content analysis"
            ]
        elif "streaming" in question.lower():
            distractors = [
                "Batch processing with micro-batch execution for improved throughput and reduced resource consumption",
                "Event-driven architecture with message queues for reliable delivery and exactly-once processing semantics",
                "Lambda architecture combining real-time and batch layers for comprehensive analytics coverage",
                "Continuous integration pipelines that automatically deploy data transformations upon code changes",
                "Time-series database optimization with automated indexing and data lifecycle management policies",
                "Distributed caching layer that pre-computes aggregations for faster dashboard and report generation"
            ]
        else:
            distractors = [
                "ETL pipelines using Apache Airflow for complex workflow orchestration with dependency management",
                "Real-time stream processing using Apache Kafka with exactly-once delivery and fault tolerance",
                "Batch data processing using Apache Spark with automatic optimization and resource management",
                "Data lake architecture using Apache Hudi for incremental data processing and time-travel queries",
                "Change data capture using Debezium for real-time database synchronization and event streaming",
                "Data validation using Great Expectations for automated data quality monitoring and alerting"
            ]

    elif domain == "Delta Live Tables (DLT)":
        if "expectation" in question.lower() or "quality" in question.lower():
            distractors = [
                "ASSERT, VALIDATE, and REJECT conditions with automatic retry logic for transient data quality issues",
                "CHECK, VERIFY, and QUARANTINE rules with machine learning-based anomaly detection capabilities",
                "MONITOR, ALERT, and ESCALATE policies with integration to external notification and ticketing systems",
                "INSPECT, APPROVE, and ROUTE workflows with human-in-the-loop validation for critical data pipelines",
                "SCAN, CLASSIFY, and SANITIZE operations with automatic PII detection and data masking capabilities",
                "TEST, BENCHMARK, and OPTIMIZE procedures with performance profiling and resource utilization analysis"
            ]
        elif "streaming" in question.lower() and "materialized" in question.lower():
            distractors = [
                "Live views process data continuously; cached tables store pre-computed results for faster query response",
                "Dynamic tables update incrementally; static views provide point-in-time snapshots of data state",
                "Stream processors handle real-time ingestion; batch aggregators perform scheduled data summarization",
                "Event tables capture changes as they occur; summary tables provide rolled-up metrics and KPIs",
                "Temporal tables maintain historical versions; current tables show only the latest data state",
                "Change streams track data modifications; reference tables store lookup data and business rules"
            ]
        elif "CDC" in question or "Change Data Capture" in question:
            distractors = [
                "MERGE CHANGES FROM with transaction log replay for maintaining data consistency across environments",
                "SYNC UPDATES INTO with conflict resolution strategies for handling concurrent modifications",
                "REPLICATE DELTAS TO with automated schema mapping and data type conversion capabilities",
                "STREAM MODIFICATIONS FROM with exactly-once delivery guarantees and ordered processing",
                "CAPTURE EVENTS INTO with event sourcing patterns for maintaining complete audit trails",
                "APPLY TRANSFORMATIONS USING with real-time data enrichment and business rule validation"
            ]
        else:
            distractors = [
                "Apache Airflow DAGs with custom operators for complex workflow orchestration and dependency management",
                "Databricks Workflows with notebook tasks for interactive development and collaborative data engineering",
                "Apache NiFi dataflows with processors for visual pipeline design and real-time data routing",
                "dbt transformations with macros for SQL-based data modeling and incremental processing logic",
                "Apache Beam pipelines with transforms for unified batch and streaming data processing across clouds",
                "Prefect workflows with tasks for modern data engineering with automatic retry and monitoring capabilities"
            ]

    elif domain == "Unity Catalog & Governance":
        if "three levels" in question.lower() or "hierarchy" in question.lower():
            distractors = [
                "Database.Collection.Document - databases organize by application, collections group by entity type, documents store records",
                "Namespace.Bucket.Object - namespaces organize by tenant, buckets group by access pattern, objects store files",
                "Workspace.Project.Dataset - workspaces organize by team, projects group by business function, datasets store tables",
                "Environment.Service.Resource - environments organize by lifecycle stage, services group by application, resources store data",
                "Domain.Subject.Entity - domains organize by business area, subjects group by data type, entities store attributes",
                "Zone.Layer.Asset - zones organize by security level, layers group by processing stage, assets store information"
            ]
        elif "external location" in question.lower():
            distractors = [
                "A Unity Catalog object that creates a virtual file system overlay for seamless access to multi-cloud storage",
                "A managed connection pool that optimizes network performance when accessing remote data sources",
                "A data federation layer that enables real-time queries across distributed storage systems without replication",
                "A caching mechanism that stores frequently accessed external data locally for improved query performance",
                "A metadata catalog that indexes external data sources and provides schema discovery and lineage tracking",
                "A security proxy that enforces fine-grained access controls when connecting to external cloud storage"
            ]
        elif "service principal" in question.lower():
            distractors = [
                "A human user identity with elevated privileges for administrative tasks and system maintenance operations",
                "A federated identity from external identity providers like Active Directory or SAML-based systems",
                "A role-based access control entity that groups users with similar permissions and responsibilities",
                "A temporary identity token generated dynamically for short-lived authentication and authorization sessions",
                "A machine learning model identity used for automated decision-making and intelligent data processing",
                "A cluster identity that represents the collective permissions of all users running jobs on that cluster"
            ]
        else:
            distractors = [
                "Apache Atlas integration for comprehensive metadata management and data governance across hybrid environments",
                "Apache Ranger policies for fine-grained access control with dynamic authorization and audit capabilities",
                "Collibra data governance platform for business glossary management and data stewardship workflows",
                "Alation data catalog for collaborative data discovery with crowdsourced annotations and quality ratings",
                "Informatica data governance suite for enterprise-scale data privacy and compliance management",
                "DataHub metadata platform for real-time data discovery and lineage tracking across the organization"
            ]

    elif domain == "Data Processing & Transformations":
        if "transformation" in question.lower() and "action" in question.lower():
            distractors = [
                "Transformation executes immediately and returns data; action defines operations but defers execution until triggered",
                "Transformation modifies data in-place; action creates new data structures without changing original datasets",
                "Transformation processes data locally on driver; action distributes computation across executor nodes",
                "Transformation validates schema compatibility; action performs type conversion and data cleaning operations",
                "Transformation optimizes query plans; action executes physical operations and materializes results to storage",
                "Transformation handles metadata operations; action manages data persistence and checkpoint creation"
            ]
        elif "broadcast" in question.lower():
            distractors = [
                "When one table has high cardinality keys that would benefit from hash-based distribution across partitions",
                "When tables have similar sizes and require shuffle-based joins for optimal load balancing",
                "When data is already partitioned on join keys and can leverage partition-wise joins for efficiency",
                "When tables contain skewed data that requires salting techniques to distribute processing evenly",
                "When join predicates are complex and require sort-merge joins for accurate result computation",
                "When tables are stored in different formats and need format-specific optimization strategies"
            ]
        elif "optimize" in question.lower() or "z-order" in question.lower():
            distractors = [
                "Sorts data by timestamp and creates time-based partitions for efficient range query processing",
                "Applies columnar compression and creates bitmap indexes for fast equality and range operations",
                "Partitions data using hash functions and distributes files across multiple storage locations evenly",
                "Creates covering indexes on frequently queried columns and maintains statistics for query optimization",
                "Implements row-level security by encrypting sensitive columns and creating access control metadata",
                "Generates materialized views for common query patterns and automatically refreshes them on data changes"
            ]
        else:
            distractors = [
                "Apache Spark with RDD API for low-level data processing and fine-grained control over parallelism",
                "Apache Flink with DataStream API for real-time event processing and complex event pattern matching",
                "Apache Beam with unified programming model for portable data processing across multiple execution engines",
                "Dask with distributed computing for scaling pandas workloads beyond single-machine memory limitations",
                "Ray with distributed machine learning for large-scale model training and hyperparameter optimization",
                "Polars with columnar processing for high-performance data manipulation with memory-efficient operations"
            ]

    elif domain == "Performance Optimization":
        if "cache" in question.lower() or "persist" in question.lower():
            distractors = [
                "Use df.checkpoint() to create fault-tolerant snapshots that survive cluster restarts and driver failures",
                "Use df.materialize() to pre-compute expensive operations and store results in distributed memory",
                "Use df.memoize() to enable automatic result caching based on input parameters and query patterns",
                "Use df.buffer() to create temporary storage pools that optimize memory allocation for iterative algorithms",
                "Use df.freeze() to create immutable copies that prevent accidental modifications during processing",
                "Use df.snapshot() to capture point-in-time data states for consistent reads across long-running operations"
            ]
        elif "partition" in question.lower():
            distractors = [
                "repartition() preserves data locality; coalesce() performs global redistribution across all executor nodes",
                "repartition() uses hash partitioning; coalesce() uses range partitioning based on column value distribution",
                "repartition() increases parallelism only; coalesce() can both increase and decrease partition counts efficiently",
                "repartition() triggers immediate evaluation; coalesce() defers execution until an action is called",
                "repartition() balances data evenly; coalesce() may create skewed partitions but avoids network overhead",
                "repartition() requires sort operations; coalesce() maintains original data ordering within partitions"
            ]
        elif "AQE" in question or "Adaptive Query Execution" in question:
            distractors = [
                "Compile-time optimization that analyzes code patterns and generates optimized execution plans before runtime",
                "Machine learning-based query planning that learns from historical query patterns and data characteristics",
                "Dynamic resource allocation that automatically scales cluster size based on workload complexity and deadlines",
                "Intelligent caching system that prefetches data based on predicted access patterns and user behavior",
                "Cost-based optimization that estimates query execution costs using sampling and chooses cheapest plans",
                "Rule-based optimization that applies predefined transformation rules to improve query execution performance"
            ]
        else:
            distractors = [
                "Materialized views with automatic refresh policies for pre-computing expensive aggregations and joins",
                "Columnar indexes with bloom filters for fast data skipping and efficient predicate evaluation",
                "Data compression with dictionary encoding for reducing storage footprint and I/O operations",
                "Query result caching with intelligent invalidation for serving repeated queries from memory",
                "Parallel execution with work-stealing schedulers for optimal resource utilization across cores",
                "Memory-mapped files with lazy loading for efficient access to large datasets without full materialization"
            ]

    elif domain == "Productionizing Data Pipelines":
        if "Asset Bundle" in question or "DAB" in question:
            distractors = [
                "A containerization framework for packaging data applications with dependencies into portable Docker images",
                "A configuration management tool for defining infrastructure as code using Terraform and cloud providers",
                "A CI/CD orchestration platform for automating testing and deployment of data engineering workflows",
                "A dependency management system for resolving library conflicts and ensuring reproducible environments",
                "A version control system optimized for large datasets and binary files used in machine learning projects",
                "A service mesh framework for managing communication between microservices in distributed data architectures"
            ]
        elif "checkpoint" in question.lower():
            distractors = [
                "To create transaction boundaries that ensure atomic operations and maintain data consistency guarantees",
                "To enable parallel processing by dividing streams into independent segments that can be processed concurrently",
                "To implement circuit breakers that prevent cascading failures during high-load or error conditions",
                "To maintain query result caches that improve performance for frequently executed streaming queries",
                "To support schema evolution by storing metadata about data format changes and migration scripts",
                "To enable data lineage tracking by recording transformation history and dependency relationships"
            ]
        elif "serverless" in question.lower():
            distractors = [
                "Container-based compute that uses Kubernetes for orchestration with automatic scaling and resource management",
                "Virtual machine provisioning that creates dedicated instances with custom configurations for each workload",
                "Microservices architecture that deploys functions as independent services with API gateway integration",
                "Edge computing platform that executes code closer to data sources for reduced latency and bandwidth",
                "Batch processing system that queues jobs for execution during off-peak hours for cost optimization",
                "Stream processing engine that handles real-time data with persistent compute resources and stateful operations"
            ]
        else:
            distractors = [
                "Apache Airflow with custom operators for complex dependency management and workflow orchestration",
                "Jenkins pipelines with build agents for continuous integration and automated testing of data code",
                "GitLab CI/CD with Docker runners for containerized deployment and environment consistency",
                "Kubernetes CronJobs with resource limits for scheduled batch processing and resource optimization",
                "Argo Workflows with DAG templates for cloud-native workflow execution and parallel processing",
                "Prefect with task runners for modern data engineering with automatic retry and failure handling"
            ]

    elif domain == "Advanced Data Engineering":
        if "partition pruning" in question.lower():
            distractors = [
                "Eliminating unused columns during query execution to reduce memory footprint and network transfer costs",
                "Removing duplicate records automatically during data ingestion to maintain data quality and storage efficiency",
                "Filtering out expired data based on time-to-live policies to comply with retention requirements",
                "Excluding corrupted files from processing pipelines to prevent downstream errors and data quality issues",
                "Bypassing empty partitions during table scans to improve query response time and resource utilization",
                "Omitting low-cardinality dimensions from join operations to reduce computational complexity and memory usage"
            ]
        elif "skew" in question.lower():
            distractors = [
                "Use bucketing with consistent hash functions to ensure even distribution across storage partitions",
                "Implement range partitioning based on statistical analysis of key value distribution patterns",
                "Apply compression techniques that reduce hot partition sizes while maintaining query performance",
                "Use materialized views to pre-aggregate skewed data and serve queries from summarized results",
                "Implement bloom filters to reduce unnecessary data access for queries with selective predicates",
                "Apply data tiering strategies that move frequently accessed skewed data to faster storage systems"
            ]
        elif "vacuum" in question.lower():
            distractors = [
                "Compacts transaction log files to improve metadata query performance and reduce storage overhead",
                "Rebuilds table statistics and indexes after major data modifications to maintain query optimizer accuracy",
                "Archives historical data to cold storage while maintaining accessibility through automated data tiering",
                "Defragments data files to eliminate gaps and improve sequential read performance for analytics workloads",
                "Purges temporary files and cached results to free up cluster storage and prevent disk space issues",
                "Optimizes column layouts and applies advanced compression to reduce storage costs and improve I/O"
            ]
        else:
            distractors = [
                "Apache Iceberg with time travel capabilities for schema evolution and hidden partitioning optimization",
                "Apache Hudi with record-level updates for incremental data processing and near real-time analytics",
                "Apache Druid with columnar storage for high-performance OLAP queries and real-time data ingestion",
                "ClickHouse with vectorized execution for ultra-fast analytical queries on compressed columnar data",
                "Apache Pinot with inverted indexes for low-latency analytical queries on real-time and batch data",
                "Apache Kudu with mutable storage for fast analytics on rapidly changing data with strong consistency"
            ]

    elif domain == "Streaming & Real-time Processing":
        if "watermark" in question.lower():
            distractors = [
                "Defines data quality thresholds that trigger automatic data validation and cleansing procedures",
                "Sets memory usage limits that prevent out-of-memory errors during high-volume stream processing",
                "Establishes throughput boundaries that automatically scale compute resources based on data velocity",
                "Creates checksum validation points that ensure data integrity during transmission and processing",
                "Defines security policies that control access to streaming data based on content sensitivity levels",
                "Sets retention policies that automatically archive or delete old streaming data to manage storage costs"
            ]
        elif "trigger" in question.lower():
            distractors = [
                "Event-driven activation based on external system notifications and webhook integrations",
                "Resource-based scheduling that starts processing when sufficient compute capacity becomes available",
                "Data-driven execution that begins when specific data quality or completeness criteria are met",
                "Time-zone aware scheduling that adjusts processing times based on global business hour requirements",
                "Priority-based queuing that processes high-importance streams before lower-priority data flows",
                "Dependency-driven orchestration that waits for upstream data sources to complete their updates"
            ]
        elif "exactly-once" in question.lower():
            distractors = [
                "At-most-once delivery with deduplication logic to prevent data loss while avoiding duplicate processing",
                "Best-effort delivery with retry mechanisms to handle transient failures and network interruptions",
                "Ordered delivery with sequence numbers to maintain message ordering across distributed processing nodes",
                "Reliable delivery with acknowledgments to ensure messages are received but may be processed multiple times",
                "Batched delivery with transaction support to group related messages and process them atomically",
                "Asynchronous delivery with eventual consistency to optimize throughput while accepting temporary inconsistencies"
            ]
        else:
            distractors = [
                "Apache Kafka with ksqlDB for real-time stream processing using SQL-based transformations and aggregations",
                "Apache Pulsar with functions for serverless stream processing with automatic scaling and multi-tenancy",
                "Apache Storm with spouts and bolts for low-latency stream processing with guaranteed message processing",
                "Apache Samza with stateful processing for complex event processing and stream-table joins",
                "Apache Apex with operators for enterprise-grade stream processing with fault tolerance and scalability",
                "Apache NiFi with processors for data flow automation with visual design and real-time monitoring"
            ]

    else:
        # Generic distractors for any other domains
        distractors = [
            "A distributed computing framework optimized for batch processing with automatic resource management",
            "A cloud-native data warehouse solution with columnar storage and serverless query execution",
            "A real-time analytics platform with stream processing and machine learning integration capabilities",
            "A data lake architecture with schema-on-read flexibility and multi-format data support",
            "A managed ETL service with visual workflow design and automatic scaling based on workload",
            "A federated query engine that provides unified access to multiple data sources without replication"
        ]

    return distractors[:6]  # Ensure exactly 6 distractors

# Process all questions and create distractors
enhanced_questions = []

for i, question_data in enumerate(questions_data, 1):
    distractors = create_domain_specific_distractors(question_data)

    enhanced_question = {
        "id": question_data['id'],
        "domain": question_data['domain'],
        "question": question_data['question'],
        "correct_answer": question_data['answer'],
        "distractors": distractors,
        "reference": question_data['reference']
    }

    enhanced_questions.append(enhanced_question)
    print(f"Processed question {i}/174: {question_data['domain']}")

# Create final JSON structure
final_json = {
    "questions": enhanced_questions
}

# Write to file
with open('databricks_questions_with_distractors.json', 'w', encoding='utf-8') as f:
    json.dump(final_json, f, indent=2, ensure_ascii=False)

print(f"\nCompleted! Created {len(enhanced_questions)} questions with distractors.")
print("File saved as: databricks_questions_with_distractors.json")