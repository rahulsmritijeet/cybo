document.addEventListener('DOMContentLoaded', function() {
    
    var navLinks = document.querySelectorAll('[data-nav]');
    var sections = document.querySelectorAll('.section');
    var hamburger = document.querySelector('.hamburger');
    var navMenu = document.querySelector('.nav-links');
    var chatWindow = document.getElementById('chatWindow');
    var userInput = document.getElementById('userInput');
    var sendBtn = document.getElementById('sendBtn');
    var clearChatBtn = document.getElementById('clearChat');
    var exportChatBtn = document.getElementById('exportChat');
    var topicBtns = document.querySelectorAll('.topic-btn');
    var categoryBtns = document.querySelectorAll('.category-btn');
    var threatCards = document.querySelectorAll('.threat-card');
    var threatLearnBtns = document.querySelectorAll('.threat-learn-btn');
    var threatModal = document.getElementById('threatModal');
    var modalClose = document.getElementById('modalClose');
    var modalCloseBtn = document.querySelector('.modal-close-btn');
    var modalOverlay = document.querySelector('.modal-overlay');
    var modalTitle = document.getElementById('modalTitle');
    var modalSeverity = document.getElementById('modalSeverity');
    var modalBody = document.getElementById('modalBody');
    var modalAskBtn = document.getElementById('modalAsk');

    var currentThreat = '';

    var responses = {
        phishing: {
            keywords: ['phishing', 'phish', 'fake email', 'suspicious email', 'scam email', 'email scam'],
            response: '<p><strong>Phishing Prevention Guide</strong></p><p>Phishing is one of the most common cyber attacks. Here is how to protect yourself:</p><ul><li><strong>Verify sender addresses</strong> - Check if the email domain matches the official company domain</li><li><strong>Look for urgency tactics</strong> - Scammers create false urgency to make you act without thinking</li><li><strong>Never click suspicious links</strong> - Hover over links to see the actual URL before clicking</li><li><strong>Check for spelling errors</strong> - Professional organizations rarely have typos in official communications</li><li><strong>Enable email filtering</strong> - Use spam filters and phishing protection features</li><li><strong>Verify requests independently</strong> - Call the organization directly using official contact information</li><li><strong>Use multi-factor authentication</strong> - Even if credentials are stolen, MFA provides extra protection</li></ul><p>If you suspect a phishing attempt, report it to your IT department or the impersonated organization.</p>'
        },
        password: {
            keywords: ['password', 'passwords', 'passphrase', 'credentials', 'login security', 'strong password'],
            response: '<p><strong>Password Security Best Practices</strong></p><p>Strong passwords are your first line of defense. Follow these guidelines:</p><ul><li><strong>Use at least 16 characters</strong> - Longer passwords are exponentially harder to crack</li><li><strong>Mix character types</strong> - Include uppercase, lowercase, numbers, and symbols</li><li><strong>Use passphrases</strong> - A phrase like "Coffee$Morning@Beach2024!" is strong and memorable</li><li><strong>Never reuse passwords</strong> - Each account should have a unique password</li><li><strong>Use a password manager</strong> - Tools like Bitwarden, 1Password, or LastPass can help</li><li><strong>Enable 2FA everywhere</strong> - Add an extra layer of security to all accounts</li><li><strong>Change passwords after breaches</strong> - Check haveibeenpwned.com regularly</li><li><strong>Avoid personal information</strong> - Never use birthdays, names, or common words</li></ul><p>Consider using a password manager to generate and store unique passwords for each account.</p>'
        },
        malware: {
            keywords: ['malware', 'virus', 'viruses', 'trojan', 'worm', 'infection', 'infected', 'antivirus'],
            response: '<p><strong>Malware Protection Strategies</strong></p><p>Malware can take many forms. Here is how to stay protected:</p><ul><li><strong>Install reputable antivirus software</strong> - Keep it updated and run regular scans</li><li><strong>Keep your OS updated</strong> - Security patches fix known vulnerabilities</li><li><strong>Download from official sources</strong> - Only use trusted app stores and websites</li><li><strong>Be cautious with attachments</strong> - Scan files before opening them</li><li><strong>Use a firewall</strong> - Enable your system firewall and consider a hardware firewall</li><li><strong>Regularly backup data</strong> - Follow the 3-2-1 backup rule</li><li><strong>Monitor system behavior</strong> - Watch for unusual slowdowns or pop-ups</li><li><strong>Use browser protection</strong> - Enable safe browsing features and use ad blockers</li></ul><p>Signs of infection include slow performance, unexpected pop-ups, and unusual network activity.</p>'
        },
        ransomware: {
            keywords: ['ransomware', 'ransom', 'encrypted files', 'file encryption', 'crypto locker', 'locked files'],
            response: '<p><strong>Ransomware Defense Guide</strong></p><p>Ransomware can be devastating. Here is how to protect yourself:</p><ul><li><strong>Backup regularly</strong> - Keep offline backups that ransomware cannot reach</li><li><strong>Use the 3-2-1 rule</strong> - 3 copies, 2 different media types, 1 offsite</li><li><strong>Keep software updated</strong> - Many ransomware attacks exploit known vulnerabilities</li><li><strong>Train employees</strong> - Most ransomware enters through phishing emails</li><li><strong>Segment your network</strong> - Limit the spread if an infection occurs</li><li><strong>Use email filtering</strong> - Block malicious attachments and links</li><li><strong>Disable macros by default</strong> - Many ransomware variants use macro-enabled documents</li><li><strong>Have an incident response plan</strong> - Know what to do if you are attacked</li></ul><p>If infected, do NOT pay the ransom. Contact law enforcement and cybersecurity professionals.</p>'
        },
        socialengineering: {
            keywords: ['social engineering', 'social engineer', 'manipulation', 'pretexting', 'baiting', 'tailgating', 'impersonation'],
            response: '<p><strong>Social Engineering Awareness</strong></p><p>Social engineering exploits human psychology. Learn to recognize these tactics:</p><ul><li><strong>Pretexting</strong> - Attackers create fake scenarios to gain trust</li><li><strong>Baiting</strong> - Offering something enticing to get you to act</li><li><strong>Quid Pro Quo</strong> - Offering a service in exchange for information</li><li><strong>Tailgating</strong> - Following authorized personnel into secure areas</li><li><strong>Vishing</strong> - Voice phishing over phone calls</li><li><strong>Smishing</strong> - SMS-based phishing attacks</li></ul><p><strong>Protection Tips:</strong></p><ul><li>Always verify identities through official channels</li><li>Be skeptical of unsolicited requests</li><li>Do not share sensitive information over the phone</li><li>Report suspicious interactions to security teams</li></ul>'
        },
        vpn: {
            keywords: ['vpn', 'virtual private network', 'tunnel', 'encryption', 'privacy', 'anonymous', 'ip address'],
            response: '<p><strong>VPN Usage Guide</strong></p><p>VPNs enhance your privacy and security online:</p><ul><li><strong>What VPNs do</strong> - Encrypt your internet traffic and mask your IP address</li><li><strong>Choose reputable providers</strong> - Look for no-log policies and strong encryption</li><li><strong>Use on public WiFi</strong> - Always connect to a VPN on untrusted networks</li><li><strong>Check for kill switches</strong> - This prevents data leaks if the VPN disconnects</li><li><strong>Understand limitations</strong> - VPNs do not make you completely anonymous</li><li><strong>Select proper protocols</strong> - WireGuard and OpenVPN are recommended</li><li><strong>Avoid free VPNs</strong> - They often sell your data or have security flaws</li></ul><p>Recommended providers include NordVPN, ExpressVPN, ProtonVPN, and Mullvad.</p>'
        },
        twofactor: {
            keywords: ['2fa', 'two factor', 'two-factor', 'mfa', 'multi-factor', 'authentication', 'authenticator', 'otp'],
            response: '<p><strong>Two-Factor Authentication Guide</strong></p><p>2FA adds a crucial extra layer of security:</p><ul><li><strong>Enable 2FA everywhere</strong> - Especially on email, banking, and social media</li><li><strong>Authenticator apps are best</strong> - Use Google Authenticator, Authy, or Microsoft Authenticator</li><li><strong>Hardware keys are most secure</strong> - YubiKey provides the strongest protection</li><li><strong>Avoid SMS when possible</strong> - SMS can be intercepted through SIM swapping</li><li><strong>Save backup codes</strong> - Store them securely in case you lose your device</li><li><strong>Use biometrics</strong> - Fingerprint and face recognition add convenience</li></ul><p><strong>Priority accounts for 2FA:</strong></p><ul><li>Email accounts (primary target for attackers)</li><li>Banking and financial services</li><li>Social media accounts</li><li>Cloud storage services</li></ul>'
        },
        wifi: {
            keywords: ['wifi', 'wi-fi', 'wireless', 'router', 'network security', 'public wifi', 'hotspot'],
            response: '<p><strong>WiFi Security Guide</strong></p><p>Secure your wireless networks with these practices:</p><ul><li><strong>Use WPA3 encryption</strong> - If available, otherwise use WPA2-AES</li><li><strong>Change default credentials</strong> - Update router admin username and password</li><li><strong>Use strong WiFi passwords</strong> - At least 20 characters with mixed character types</li><li><strong>Hide your SSID</strong> - Disable SSID broadcast for added obscurity</li><li><strong>Enable firewall</strong> - Use your router built-in firewall features</li><li><strong>Update router firmware</strong> - Keep your router software current</li><li><strong>Create guest networks</strong> - Separate visitors from your main network</li><li><strong>Disable WPS</strong> - WiFi Protected Setup has known vulnerabilities</li></ul><p><strong>On public WiFi:</strong></p><ul><li>Always use a VPN</li><li>Avoid accessing sensitive accounts</li><li>Disable auto-connect features</li><li>Use HTTPS-only mode in your browser</li></ul>'
        },
        databreach: {
            keywords: ['data breach', 'breach', 'leaked', 'leak', 'exposed', 'hacked', 'compromised', 'stolen data'],
            response: '<p><strong>Data Breach Response Guide</strong></p><p>If your data has been compromised, take these steps:</p><ul><li><strong>Change passwords immediately</strong> - Start with the breached account and any using the same password</li><li><strong>Enable 2FA</strong> - Add extra protection to all accounts</li><li><strong>Monitor your accounts</strong> - Watch for unauthorized transactions or activities</li><li><strong>Check haveibeenpwned.com</strong> - See if your email appears in known breaches</li><li><strong>Freeze your credit</strong> - Prevent new accounts from being opened in your name</li><li><strong>Set up fraud alerts</strong> - Get notified of suspicious credit activities</li><li><strong>Review bank statements</strong> - Look for unauthorized charges</li><li><strong>Be wary of follow-up scams</strong> - Attackers may use breach data for targeted phishing</li></ul><p>Consider using identity monitoring services to track potential misuse of your information.</p>'
        },
        privacy: {
            keywords: ['privacy', 'private', 'tracking', 'tracker', 'cookies', 'data collection', 'surveillance'],
            response: '<p><strong>Digital Privacy Protection</strong></p><p>Take control of your online privacy:</p><ul><li><strong>Review privacy settings</strong> - Audit settings on all social media and online accounts</li><li><strong>Use privacy-focused browsers</strong> - Firefox, Brave, or Tor for sensitive browsing</li><li><strong>Install privacy extensions</strong> - uBlock Origin, Privacy Badger, HTTPS Everywhere</li><li><strong>Limit data sharing</strong> - Only provide necessary information to services</li><li><strong>Use encrypted messaging</strong> - Signal, WhatsApp, or Telegram for private chats</li><li><strong>Check app permissions</strong> - Remove unnecessary access to camera, microphone, location</li><li><strong>Use private search engines</strong> - DuckDuckGo, Startpage, or Brave Search</li><li><strong>Clear cookies regularly</strong> - Or use containers to isolate browsing sessions</li></ul><p>Remember: if a service is free, you are likely the product.</p>'
        },
        backup: {
            keywords: ['backup', 'backups', 'back up', 'restore', 'recovery', 'data loss', 'disaster recovery'],
            response: '<p><strong>Data Backup Best Practices</strong></p><p>Protect your data with proper backup strategies:</p><ul><li><strong>Follow the 3-2-1 rule</strong> - 3 copies, 2 different media types, 1 offsite location</li><li><strong>Automate backups</strong> - Set up scheduled automatic backups</li><li><strong>Test your backups</strong> - Regularly verify that you can restore from backups</li><li><strong>Encrypt backup data</strong> - Protect backups with strong encryption</li><li><strong>Use cloud backup services</strong> - Backblaze, Carbonite, or cloud provider options</li><li><strong>Keep offline copies</strong> - Air-gapped backups prevent ransomware access</li><li><strong>Version your backups</strong> - Keep multiple versions to recover from different points</li><li><strong>Document your process</strong> - Create clear restoration procedures</li></ul><p>Critical data to backup: documents, photos, financial records, passwords database, and system configurations.</p>'
        },
        ddos: {
            keywords: ['ddos', 'denial of service', 'dos attack', 'traffic flood', 'server attack'],
            response: '<p><strong>DDoS Attack Information</strong></p><p>Understanding and defending against DDoS attacks:</p><ul><li><strong>What is DDoS</strong> - Overwhelming servers with massive traffic to cause downtime</li><li><strong>Use DDoS protection services</strong> - Cloudflare, AWS Shield, Akamai</li><li><strong>Implement rate limiting</strong> - Restrict requests from single sources</li><li><strong>Use content delivery networks</strong> - Distribute traffic across multiple servers</li><li><strong>Monitor traffic patterns</strong> - Detect anomalies early</li><li><strong>Have an incident response plan</strong> - Know who to contact and what to do</li><li><strong>Overprovision bandwidth</strong> - Have capacity to absorb some attack traffic</li></ul><p>For businesses, consider professional DDoS mitigation services for comprehensive protection.</p>'
        },
        zeroday: {
            keywords: ['zero day', 'zero-day', 'zeroday', '0day', 'unknown vulnerability', 'unpatched'],
            response: '<p><strong>Zero-Day Vulnerability Information</strong></p><p>Zero-day exploits target unknown vulnerabilities:</p><ul><li><strong>What are zero-days</strong> - Attacks exploiting vulnerabilities before patches exist</li><li><strong>Why they are dangerous</strong> - No defense exists until the vulnerability is discovered</li><li><strong>Defense in depth</strong> - Use multiple security layers</li><li><strong>Keep software updated</strong> - Install patches as soon as they are released</li><li><strong>Use behavior-based detection</strong> - Traditional signature-based antivirus is not enough</li><li><strong>Implement network segmentation</strong> - Limit damage if a zero-day is exploited</li><li><strong>Monitor for anomalies</strong> - Watch for unusual system or network behavior</li><li><strong>Use application whitelisting</strong> - Only allow approved applications to run</li></ul><p>Zero-days are typically used in targeted attacks against high-value targets.</p>'
        },
        identity: {
            keywords: ['identity theft', 'identity', 'stolen identity', 'fraud', 'impersonate'],
            response: '<p><strong>Identity Theft Prevention</strong></p><p>Protect yourself from identity theft:</p><ul><li><strong>Monitor your credit</strong> - Check credit reports regularly from all three bureaus</li><li><strong>Freeze your credit</strong> - Prevent unauthorized new accounts</li><li><strong>Secure personal documents</strong> - Shred sensitive papers and secure physical documents</li><li><strong>Be careful on social media</strong> - Do not share personal details publicly</li><li><strong>Use strong authentication</strong> - Protect all financial accounts with 2FA</li><li><strong>Review statements regularly</strong> - Check bank and credit card statements monthly</li><li><strong>Be wary of unsolicited contacts</strong> - Verify identity before sharing information</li><li><strong>Use identity monitoring services</strong> - Get alerts about potential misuse</li></ul><p>If you suspect identity theft, file a report at IdentityTheft.gov and contact the FTC.</p>'
        },
        spyware: {
            keywords: ['spyware', 'spy', 'keylogger', 'monitoring', 'stalkerware'],
            response: '<p><strong>Spyware Protection Guide</strong></p><p>Spyware secretly monitors your activities:</p><ul><li><strong>Signs of infection</strong> - Slow performance, battery drain, high data usage</li><li><strong>Use anti-spyware tools</strong> - Malwarebytes, Spybot, Windows Defender</li><li><strong>Check installed apps</strong> - Remove unfamiliar applications</li><li><strong>Review app permissions</strong> - Check what apps can access</li><li><strong>Be careful with free software</strong> - Spyware often bundles with free downloads</li><li><strong>Avoid suspicious links</strong> - Spyware can be installed through malicious websites</li><li><strong>Keep systems updated</strong> - Patches fix vulnerabilities used to install spyware</li><li><strong>Use encrypted communications</strong> - Make it harder for spyware to capture data</li></ul><p>If you suspect stalkerware on your device, seek help from domestic abuse resources before removing it.</p>'
        }
    };

    var threatData = {
        phishing: {
            title: 'Phishing Attacks',
            severity: 'HIGH RISK',
            content: '<h4>What is Phishing?</h4><p>Phishing is a cybercrime where attackers pose as legitimate institutions to lure individuals into providing sensitive data such as personal information, banking and credit card details, and passwords.</p><h4>Common Types of Phishing</h4><ul><li><strong>Email Phishing</strong> - Mass emails impersonating trusted organizations</li><li><strong>Spear Phishing</strong> - Targeted attacks on specific individuals</li><li><strong>Whaling</strong> - Attacks targeting high-level executives</li><li><strong>Clone Phishing</strong> - Duplicating legitimate emails with malicious links</li><li><strong>Vishing</strong> - Voice-based phishing over phone calls</li><li><strong>Smishing</strong> - SMS text message phishing</li></ul><h4>Warning Signs</h4><ul><li>Urgent or threatening language</li><li>Requests for personal information</li><li>Suspicious sender addresses</li><li>Poor grammar and spelling</li><li>Mismatched or suspicious URLs</li><li>Unexpected attachments</li></ul><h4>Statistics</h4><p>Over 90% of data breaches start with a phishing attack. In 2023, phishing attacks increased by 61% compared to the previous year.</p>'
        },
        malware: {
            title: 'Malware Threats',
            severity: 'HIGH RISK',
            content: '<h4>What is Malware?</h4><p>Malware, short for malicious software, refers to any software intentionally designed to cause damage to a computer, server, client, or computer network.</p><h4>Types of Malware</h4><ul><li><strong>Viruses</strong> - Self-replicating code that attaches to programs</li><li><strong>Worms</strong> - Self-replicating malware that spreads across networks</li><li><strong>Trojans</strong> - Malware disguised as legitimate software</li><li><strong>Ransomware</strong> - Encrypts files and demands payment</li><li><strong>Spyware</strong> - Secretly monitors user activity</li><li><strong>Adware</strong> - Displays unwanted advertisements</li><li><strong>Rootkits</strong> - Provides unauthorized system access</li><li><strong>Keyloggers</strong> - Records keystrokes to steal credentials</li></ul><h4>Infection Vectors</h4><ul><li>Email attachments</li><li>Malicious websites</li><li>Infected USB drives</li><li>Software downloads</li><li>Network vulnerabilities</li></ul><h4>Statistics</h4><p>Over 560,000 new malware instances are detected daily. The average cost of a malware attack on a company is $2.6 million.</p>'
        },
        ransomware: {
            title: 'Ransomware',
            severity: 'CRITICAL',
            content: '<h4>What is Ransomware?</h4><p>Ransomware is a type of malware that encrypts victim files and demands a ransom payment to restore access. It has become one of the most profitable forms of cybercrime.</p><h4>How Ransomware Works</h4><ol><li><strong>Infection</strong> - Typically through phishing emails or exploited vulnerabilities</li><li><strong>Encryption</strong> - Files are encrypted with strong cryptographic algorithms</li><li><strong>Ransom Demand</strong> - Victim receives instructions for payment</li><li><strong>Payment</strong> - Usually demanded in cryptocurrency</li><li><strong>Decryption</strong> - Keys may or may not be provided after payment</li></ol><h4>Notable Ransomware Families</h4><ul><li>WannaCry</li><li>NotPetya</li><li>REvil/Sodinokibi</li><li>Ryuk</li><li>LockBit</li><li>Conti</li></ul><h4>Statistics</h4><p>Ransomware attacks occur every 11 seconds. The average ransom payment in 2023 exceeded $1.5 million. Total ransomware damages are projected to reach $265 billion annually by 2031.</p>'
        },
        socialengineering: {
            title: 'Social Engineering',
            severity: 'HIGH RISK',
            content: '<h4>What is Social Engineering?</h4><p>Social engineering is the psychological manipulation of people into performing actions or divulging confidential information. It exploits human psychology rather than technical vulnerabilities.</p><h4>Common Techniques</h4><ul><li><strong>Pretexting</strong> - Creating a fabricated scenario to engage a victim</li><li><strong>Baiting</strong> - Offering something enticing to an end user in exchange for information</li><li><strong>Quid Pro Quo</strong> - Requesting information in exchange for something</li><li><strong>Tailgating</strong> - Following authorized personnel into restricted areas</li><li><strong>Piggybacking</strong> - Similar to tailgating but with consent from the authorized person</li><li><strong>Watering Hole</strong> - Compromising websites frequently visited by targets</li></ul><h4>Psychological Principles Exploited</h4><ul><li>Authority - Impersonating authority figures</li><li>Urgency - Creating time pressure</li><li>Fear - Threatening negative consequences</li><li>Trust - Building rapport before attacking</li><li>Greed - Offering rewards or prizes</li></ul><h4>Statistics</h4><p>98% of cyber attacks rely on social engineering. Human error is involved in 95% of all security breaches.</p>'
        },
        ddos: {
            title: 'DDoS Attacks',
            severity: 'MEDIUM RISK',
            content: '<h4>What is a DDoS Attack?</h4><p>A Distributed Denial of Service (DDoS) attack attempts to disrupt normal traffic of a targeted server, service, or network by overwhelming it with a flood of internet traffic from multiple sources.</p><h4>Types of DDoS Attacks</h4><ul><li><strong>Volumetric Attacks</strong> - Overwhelm bandwidth with massive traffic</li><li><strong>Protocol Attacks</strong> - Exploit weaknesses in network protocols</li><li><strong>Application Layer Attacks</strong> - Target specific applications or services</li></ul><h4>Common DDoS Methods</h4><ul><li>UDP Flood</li><li>SYN Flood</li><li>HTTP Flood</li><li>Ping of Death</li><li>Slowloris</li><li>DNS Amplification</li></ul><h4>Impact</h4><ul><li>Service downtime</li><li>Revenue loss</li><li>Reputation damage</li><li>Customer trust erosion</li></ul><h4>Statistics</h4><p>DDoS attacks increased by 203% in the first half of 2023. The largest recorded DDoS attack peaked at 3.47 Tbps.</p>'
        },
        zeroday: {
            title: 'Zero-Day Exploits',
            severity: 'CRITICAL',
            content: '<h4>What is a Zero-Day Exploit?</h4><p>A zero-day exploit targets a previously unknown vulnerability in software or hardware. The term "zero-day" refers to the fact that developers have had zero days to fix the vulnerability because they did not know it existed.</p><h4>Zero-Day Timeline</h4><ol><li><strong>Discovery</strong> - Vulnerability is discovered by attackers or researchers</li><li><strong>Exploitation</strong> - Attackers create and deploy exploits</li><li><strong>Disclosure</strong> - Vulnerability becomes known to vendor</li><li><strong>Patch Development</strong> - Vendor creates a fix</li><li><strong>Patch Deployment</strong> - Users install the update</li></ol><h4>Why Zero-Days Are Dangerous</h4><ul><li>No existing patches or defenses</li><li>Traditional antivirus cannot detect them</li><li>Often used in targeted attacks</li><li>Can remain undetected for extended periods</li><li>High value on black markets</li></ul><h4>Famous Zero-Day Attacks</h4><ul><li>Stuxnet</li><li>Log4Shell</li><li>EternalBlue</li><li>Heartbleed</li></ul><h4>Statistics</h4><p>Zero-day vulnerabilities sell for $100,000 to $2.5 million on the black market. In 2023, 97 zero-day vulnerabilities were exploited in the wild.</p>'
        },
        identity: {
            title: 'Identity Theft',
            severity: 'HIGH RISK',
            content: '<h4>What is Identity Theft?</h4><p>Identity theft occurs when someone uses your personal information without your permission to commit fraud or other crimes. This can include your name, Social Security number, credit card information, or other identifying details.</p><h4>Types of Identity Theft</h4><ul><li><strong>Financial Identity Theft</strong> - Using stolen identity for financial gain</li><li><strong>Medical Identity Theft</strong> - Using identity to obtain medical care</li><li><strong>Criminal Identity Theft</strong> - Giving stolen identity to law enforcement</li><li><strong>Synthetic Identity Theft</strong> - Creating new identities from multiple sources</li><li><strong>Child Identity Theft</strong> - Using minors information</li><li><strong>Tax Identity Theft</strong> - Filing fraudulent tax returns</li></ul><h4>How Identity Theft Happens</h4><ul><li>Data breaches</li><li>Phishing attacks</li><li>Mail theft</li><li>Dumpster diving</li><li>Social engineering</li><li>Skimming devices</li><li>Public WiFi interception</li></ul><h4>Statistics</h4><p>Identity theft affected 15 million Americans in 2023. Total losses exceeded $52 billion. A new victim occurs every 22 seconds.</p>'
        },
        spyware: {
            title: 'Spyware',
            severity: 'MEDIUM RISK',
            content: '<h4>What is Spyware?</h4><p>Spyware is malicious software designed to enter your computer device, gather data about you, and forward it to a third party without your consent. It can track almost everything you do on your device.</p><h4>Types of Spyware</h4><ul><li><strong>Keyloggers</strong> - Record every keystroke</li><li><strong>Password Stealers</strong> - Harvest saved credentials</li><li><strong>Banking Trojans</strong> - Target financial information</li><li><strong>Infostealers</strong> - Collect various types of data</li><li><strong>Stalkerware</strong> - Used for personal surveillance</li><li><strong>Cookie Trackers</strong> - Monitor browsing habits</li></ul><h4>Signs of Spyware Infection</h4><ul><li>Slow computer performance</li><li>Unexpected pop-up ads</li><li>New toolbars or search engines</li><li>Random error messages</li><li>High CPU or memory usage</li><li>Unexplained data usage</li><li>Battery draining quickly on mobile devices</li></ul><h4>Statistics</h4><p>80% of internet users have had their systems affected by spyware. Spyware accounts for approximately 50% of all malware infections.</p>'
        }
    };

    var defaultResponse = '<p><strong>General Cybersecurity Advice</strong></p><p>Here are essential cybersecurity practices everyone should follow:</p><ul><li><strong>Keep software updated</strong> - Install security patches promptly</li><li><strong>Use strong, unique passwords</strong> - Consider a password manager</li><li><strong>Enable two-factor authentication</strong> - Add extra security to accounts</li><li><strong>Be cautious with emails</strong> - Verify before clicking links or attachments</li><li><strong>Backup your data regularly</strong> - Follow the 3-2-1 backup rule</li><li><strong>Use a VPN on public WiFi</strong> - Protect your data on untrusted networks</li><li><strong>Review privacy settings</strong> - Limit data sharing on social media</li><li><strong>Stay informed</strong> - Keep up with the latest security threats</li></ul><p>Feel free to ask about specific topics like phishing, passwords, malware, ransomware, VPN, WiFi security, or data breaches.</p>';

    function navigateTo(sectionId) {
        sections.forEach(function(section) {
            section.classList.remove('active');
        });
        
        var targetSection = document.getElementById(sectionId);
        if (targetSection) {
            targetSection.classList.add('active');
        }
        
        navLinks.forEach(function(link) {
            link.classList.remove('active');
            if (link.getAttribute('data-nav') === sectionId) {
                link.classList.add('active');
            }
        });
        
        if (navMenu) {
            navMenu.classList.remove('active');
        }
        if (hamburger) {
            hamburger.classList.remove('active');
        }
        
        window.scrollTo(0, 0);
    }

    navLinks.forEach(function(link) {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            var target = this.getAttribute('data-nav');
            navigateTo(target);
        });
    });

    if (hamburger) {
        hamburger.addEventListener('click', function() {
            this.classList.toggle('active');
            if (navMenu) {
                navMenu.classList.toggle('active');
            }
        });
    }

    function addMessage(content, isUser) {
        var messageDiv = document.createElement('div');
        messageDiv.className = 'chat-message ' + (isUser ? 'user-message' : 'bot-message');
        
        var avatar = document.createElement('div');
        avatar.className = 'message-avatar';
        avatar.textContent = isUser ? 'U' : 'AI';
        
        var contentDiv = document.createElement('div');
        contentDiv.className = 'message-content';
        contentDiv.innerHTML = content;
        
        var timestamp = document.createElement('div');
        timestamp.className = 'message-timestamp';
        var now = new Date();
        timestamp.textContent = now.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
        
        messageDiv.appendChild(avatar);
        messageDiv.appendChild(contentDiv);
        messageDiv.appendChild(timestamp);
        
        if (chatWindow) {
            chatWindow.appendChild(messageDiv);
            chatWindow.scrollTop = chatWindow.scrollHeight;
        }
    }

    function showTypingIndicator() {
        var typingDiv = document.createElement('div');
        typingDiv.className = 'chat-message bot-message typing-indicator';
        typingDiv.id = 'typingIndicator';
        
        var avatar = document.createElement('div');
        avatar.className = 'message-avatar';
        avatar.textContent = 'AI';
        
        var contentDiv = document.createElement('div');
        contentDiv.className = 'message-content';
        contentDiv.innerHTML = '<span class="typing-dots"><span>.</span><span>.</span><span>.</span></span>';
        
        typingDiv.appendChild(avatar);
        typingDiv.appendChild(contentDiv);
        
        if (chatWindow) {
            chatWindow.appendChild(typingDiv);
            chatWindow.scrollTop = chatWindow.scrollHeight;
        }
    }

    function removeTypingIndicator() {
        var indicator = document.getElementById('typingIndicator');
        if (indicator) {
            indicator.remove();
        }
    }

    function getBotResponse(userMessage) {
        var lowerMessage = userMessage.toLowerCase();
        
        for (var key in responses) {
            if (responses.hasOwnProperty(key)) {
                var data = responses[key];
                for (var i = 0; i < data.keywords.length; i++) {
                    if (lowerMessage.indexOf(data.keywords[i]) !== -1) {
                        return data.response;
                    }
                }
            }
        }
        
        if (lowerMessage.indexOf('hello') !== -1 || lowerMessage.indexOf('hi') !== -1 || lowerMessage.indexOf('hey') !== -1) {
            return '<p><strong>Welcome to CyberShield Assistant</strong></p><p>Hello! I am your cybersecurity advisor. I can help you learn about:</p><ul><li>Phishing prevention</li><li>Password security</li><li>Malware protection</li><li>Ransomware defense</li><li>Social engineering awareness</li><li>VPN usage</li><li>WiFi security</li><li>Two-factor authentication</li><li>Data breach response</li><li>Privacy protection</li></ul><p>What would you like to learn about today?</p>';
        }
        
        if (lowerMessage.indexOf('help') !== -1 || lowerMessage.indexOf('what can you do') !== -1) {
            return '<p><strong>How I Can Help</strong></p><p>I am designed to provide cybersecurity guidance on various topics:</p><ul><li>Type <strong>"phishing"</strong> for phishing prevention tips</li><li>Type <strong>"password"</strong> for password security advice</li><li>Type <strong>"malware"</strong> for malware protection strategies</li><li>Type <strong>"ransomware"</strong> for ransomware defense</li><li>Type <strong>"social engineering"</strong> for awareness tips</li><li>Type <strong>"VPN"</strong> for VPN usage guide</li><li>Type <strong>"2FA"</strong> for authentication information</li><li>Type <strong>"WiFi"</strong> for wireless security tips</li><li>Type <strong>"data breach"</strong> for breach response steps</li><li>Type <strong>"privacy"</strong> for privacy protection tips</li><li>Type <strong>"backup"</strong> for backup best practices</li></ul><p>Just type any of these topics or ask a question!</p>';
        }
        
        if (lowerMessage.indexOf('thank') !== -1) {
            return '<p>You are welcome! Stay safe online. If you have more questions about cybersecurity, feel free to ask anytime.</p>';
        }
        
        return defaultResponse;
    }

    function sendMessage() {
        if (!userInput) return;
        
        var message = userInput.value.trim();
        if (message === '') return;
        
        addMessage(message, true);
        userInput.value = '';
        
        showTypingIndicator();
        
        setTimeout(function() {
            removeTypingIndicator();
            var response = getBotResponse(message);
            addMessage(response, false);
        }, 1000 + Math.random() * 1000);
    }

    if (sendBtn) {
        sendBtn.addEventListener('click', sendMessage);
    }

    if (userInput) {
        userInput.addEventListener('keypress', function(e) {
            if (e.key === 'Enter') {
                sendMessage();
            }
        });
    }

    if (clearChatBtn) {
        clearChatBtn.addEventListener('click', function() {
            if (chatWindow) {
                chatWindow.innerHTML = '';
                addMessage('<p><strong>Chat Cleared</strong></p><p>How can I help you with cybersecurity today?</p>', false);
            }
        });
    }

    if (exportChatBtn) {
        exportChatBtn.addEventListener('click', function() {
            if (!chatWindow) return;
            
            var messages = chatWindow.querySelectorAll('.chat-message');
            var exportText = 'CyberShield Chat Export\n';
            exportText += '========================\n';
            exportText += 'Date: ' + new Date().toLocaleString() + '\n\n';
            
            messages.forEach(function(msg) {
                var isUser = msg.classList.contains('user-message');
                var content = msg.querySelector('.message-content');
                var timestamp = msg.querySelector('.message-timestamp');
                
                if (content) {
                    var prefix = isUser ? 'USER: ' : 'BOT: ';
                    var time = timestamp ? ' [' + timestamp.textContent + ']' : '';
                    exportText += prefix + content.textContent.trim() + time + '\n\n';
                }
            });
            
            var blob = new Blob([exportText], { type: 'text/plain' });
            var url = URL.createObjectURL(blob);
            var a = document.createElement('a');
            a.href = url;
            a.download = 'cybershield-chat-' + Date.now() + '.txt';
            document.body.appendChild(a);
            a.click();
            document.body.removeChild(a);
            URL.revokeObjectURL(url);
        });
    }

    topicBtns.forEach(function(btn) {
        btn.addEventListener('click', function() {
            var topic = this.getAttribute('data-topic');
            if (userInput) {
                userInput.value = topic;
                sendMessage();
            }
        });
    });

    categoryBtns.forEach(function(btn) {
        btn.addEventListener('click', function() {
            var self = this;
            categoryBtns.forEach(function(b) {
                b.classList.remove('active');
            });
            self.classList.add('active');
            
            var category = self.getAttribute('data-category');
            
            threatCards.forEach(function(card) {
                if (category === 'all' || card.getAttribute('data-category') === category) {
                    card.style.display = 'block';
                    setTimeout(function() {
                        card.style.opacity = '1';
                        card.style.transform = 'translateY(0)';
                    }, 10);
                } else {
                    card.style.opacity = '0';
                    card.style.transform = 'translateY(20px)';
                    setTimeout(function() {
                        card.style.display = 'none';
                    }, 300);
                }
            });
        });
    });

    function openModal(threatKey) {
        var threat = threatData[threatKey];
        if (!threat || !threatModal) return;
        
        currentThreat = threatKey;
        
        if (modalTitle) modalTitle.textContent = threat.title;
        if (modalSeverity) {
            modalSeverity.textContent = threat.severity;
            modalSeverity.className = 'modal-severity';
            if (threat.severity === 'CRITICAL') {
                modalSeverity.classList.add('critical');
            } else if (threat.severity === 'HIGH RISK') {
                modalSeverity.classList.add('high');
            } else {
                modalSeverity.classList.add('medium');
            }
        }
        if (modalBody) modalBody.innerHTML = threat.content;
        
        threatModal.classList.add('active');
        document.body.style.overflow = 'hidden';
    }

    function closeModal() {
        if (threatModal) {
            threatModal.classList.remove('active');
            document.body.style.overflow = '';
            currentThreat = '';
        }
    }

    threatLearnBtns.forEach(function(btn) {
        btn.addEventListener('click', function() {
            var threatKey = this.closest('.threat-card').getAttribute('data-threat');
            openModal(threatKey);
        });
    });

    if (modalClose) {
        modalClose.addEventListener('click', closeModal);
    }

    if (modalCloseBtn) {
        modalCloseBtn.addEventListener('click', closeModal);
    }

    if (modalOverlay) {
        modalOverlay.addEventListener('click', closeModal);
    }

    if (modalAskBtn) {
        modalAskBtn.addEventListener('click', function() {
            var threatToAsk = currentThreat;
            closeModal();
            navigateTo('chatbot');
            
            setTimeout(function() {
                if (userInput && threatToAsk) {
                    var topicMap = {
                        phishing: 'Tell me about phishing prevention',
                        malware: 'How do I protect against malware',
                        ransomware: 'How do I defend against ransomware',
                        socialengineering: 'What is social engineering',
                        ddos: 'What are DDoS attacks',
                        zeroday: 'What are zero-day exploits',
                        identity: 'How do I prevent identity theft',
                        spyware: 'How do I protect against spyware'
                    };
                    
                    userInput.value = topicMap[threatToAsk] || threatToAsk;
                    sendMessage();
                }
            }, 500);
        });
    }

    document.addEventListener('keydown', function(e) {
        if (e.key === 'Escape') {
            closeModal();
        }
    });

    var observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    var observer = new IntersectionObserver(function(entries) {
        entries.forEach(function(entry) {
            if (entry.isIntersecting) {
                entry.target.classList.add('animate-in');
            }
        });
    }, observerOptions);

    document.querySelectorAll('.feature-card, .threat-card, .stat-item').forEach(function(el) {
        observer.observe(el);
    });

    var statNumbers = document.querySelectorAll('.stat-number');
    
    function animateCounter(element) {
        var target = element.getAttribute('data-count');
        if (!target) return;
        
        var targetNum = parseInt(target.replace(/[^0-9]/g, ''));
        var suffix = target.replace(/[0-9]/g, '');
        var duration = 2000;
        var step = targetNum / (duration / 16);
        var current = 0;
        
        var counter = setInterval(function() {
            current += step;
            if (current >= targetNum) {
                current = targetNum;
                clearInterval(counter);
            }
            element.textContent = Math.floor(current).toLocaleString() + suffix;
        }, 16);
    }

    var statsObserver = new IntersectionObserver(function(entries) {
        entries.forEach(function(entry) {
            if (entry.isIntersecting) {
                animateCounter(entry.target);
                statsObserver.unobserve(entry.target);
            }
        });
    }, { threshold: 0.5 });

    statNumbers.forEach(function(stat) {
        statsObserver.observe(stat);
    });

    function createParticle() {
        var particle = document.createElement('div');
        particle.className = 'particle';
        particle.style.left = Math.random() * 100 + 'vw';
        particle.style.animationDuration = (Math.random() * 3 + 2) + 's';
        particle.style.opacity = Math.random() * 0.5 + 0.1;
        particle.style.width = particle.style.height = (Math.random() * 4 + 2) + 'px';
        
        document.body.appendChild(particle);
        
        setTimeout(function() {
            particle.remove();
        }, 5000);
    }

    setInterval(createParticle, 300);

    var style = document.createElement('style');
    style.textContent = '.particle{position:fixed;background:var(--neon-green);border-radius:50%;pointer-events:none;z-index:-1;animation:particleFloat linear forwards}@keyframes particleFloat{0%{transform:translateY(100vh) rotate(0deg);opacity:0}10%{opacity:0.3}90%{opacity:0.3}100%{transform:translateY(-100vh) rotate(720deg);opacity:0}}.typing-dots span{animation:typingDot 1.4s infinite;display:inline-block}.typing-dots span:nth-child(2){animation-delay:0.2s}.typing-dots span:nth-child(3){animation-delay:0.4s}@keyframes typingDot{0%,60%,100%{transform:translateY(0)}30%{transform:translateY(-10px)}}.animate-in{animation:fadeInUp 0.6s ease forwards}@keyframes fadeInUp{from{opacity:0;transform:translateY(30px)}to{opacity:1;transform:translateY(0)}}.modal-severity.critical{background:linear-gradient(135deg,#ff0040,#ff4080)}.modal-severity.high{background:linear-gradient(135deg,#ff6b00,#ff9500)}.modal-severity.medium{background:linear-gradient(135deg,#ffcc00,#ffdd44);color:#000}';
    document.head.appendChild(style);

    setTimeout(function() {
        addMessage('<p><strong>Welcome to CyberShield Assistant</strong></p><p>Hello! I am your AI-powered cybersecurity advisor. Ask me anything about staying safe online - from phishing prevention to password security, malware protection, and more.</p><p>Type a topic or question to get started!</p>', false);
    }, 500);

});
