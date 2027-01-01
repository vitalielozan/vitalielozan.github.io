export function labs(t) {
  return [
    {
      id: 'physical',
      image: new URL('../assets/projects/homelab.webp', import.meta.url).href,
      featured: true,
      categories: [1, 2],
      title: t('Physisches IT-HomeLab', 'Physical IT HomeLab'),
      status: t('Laufende Übungen', 'Ongoing practice'),
      copy: [
        t(
          'Zwei Cisco-Router, zwei Switches und eine ASA 5505 bilden mein Testnetz für Linux-Server und Windows-Clients.',
          'Two Cisco routers, two switches and an ASA 5505 form my test network for Linux servers and Windows clients.',
        ),
      ],
      technologies: [
        'Cisco IOS',
        'ASA 5505',
        'AlmaLinux',
        'Raspberry Pi',
        'Windows',
        'BIND9',
        'Nginx',
        'SSH',
        'Prometheus',
        'Grafana',
      ],
      nodes: [
        [
          'ASA 5505',
          t(
            'Die Firewall kontrolliert den Verkehr zwischen Netzen anhand von Regeln.',
            'The firewall applies rules to traffic between networks.',
          ),
        ],
        [
          '2 x Router',
          t(
            'Statische Routen legen den nächsten Weg zu einem Zielnetz fest.',
            'Static routes specify the next hop towards a destination network.',
          ),
        ],
        [
          '2 x Switch',
          t(
            'VLANs trennen die angeschlossenen Geräte in logische Netze.',
            'VLANs separate attached devices into logical networks.',
          ),
        ],
        [
          'Linux',
          t(
            'Am Raspberry Pi und mit AlmaLinux übe ich die Verwaltung von Serverdiensten.',
            'I use a Raspberry Pi and AlmaLinux to practise managing server services.',
          ),
        ],
        [
          'Windows',
          t(
            'Ein Client eignet sich zum Prüfen von DHCP, DNS und Webzugriff.',
            'A client provides a way to check DHCP, DNS and web access.',
          ),
        ],
      ],
      notes: [
        t(
          'Hardware aufgebaut. Router und Switches verbinden die Laborgeräte. Die ASA dient als Testumgebung für Firewall-Regeln.',
          'Hardware assembled. Routers and switches connect the lab devices. The ASA provides a place to practise firewall rules.',
        ),
        t(
          'Übungen zu Segmentierung mit VLANs, statischem Routing, DHCP, BIND9-DNS, Nginx, SSH und ACLs. Ich vertiefe die Firewall-Konfiguration und das Monitoring mit Prometheus und Grafana.',
          'Exercises cover VLAN segmentation, static routing, DHCP, BIND9 DNS, Nginx, SSH and ACLs. I continue to practise firewall configuration and monitoring with Prometheus and Grafana.',
        ),
        t(
          'Ist eine Website unerreichbar, kommen Netzwerk, Namensauflösung und Webdienst als Ursache infrage.',
          'An unreachable site can indicate a network, name resolution or web service problem.',
        ),
        t(
          'Zuerst die DHCP-Zuweisung und das Gateway prüfen, dann den direkten Zugriff mit dem Zugriff über DNS vergleichen und den Nginx-Dienst kontrollieren.',
          'Check the DHCP lease and gateway, compare direct access with access by DNS name, then inspect the Nginx service.',
        ),
        t(
          'Getrennte Tests für Netzwerk und Dienste helfen mir, Fehler gezielt einzugrenzen.',
          'Testing connectivity and services separately helps me isolate faults.',
        ),
      ],
    },
    {
      id: 'campus',
      image: new URL('../assets/projects/campusnetz.webp', import.meta.url)
        .href,
      featured: true,
      categories: [1],
      title: t('Campusnetz für Unternehmen', 'Enterprise Campus Network'),
      status: t('In Packet Tracer umgesetzt', 'Implemented in Packet Tracer'),
      copy: [
        t(
          'Ein simuliertes Campusnetz mit drei Ebenen, redundanten Uplinks und sechs getrennten Abteilungsnetzen.',
          'A simulated three-tier campus with redundant uplinks and six separate departmental networks.',
        ),
      ],
      technologies: [
        'Cisco Packet Tracer',
        'L2/L3 EtherChannel',
        'LACP',
        'OSPF Area 0',
        'HSRP',
        'Rapid PVST+',
        'Inter-VLAN Routing',
        'IPv4',
      ],
      nodes: ['Core', 'Distribution', 'Access'].flatMap((name, i) =>
        [1, 2].map((n) => [
          name + ' ' + n,
          [
            t(
              'Der Multilayer-Switch vermittelt gerouteten Verkehr im Backbone über OSPF Area 0.',
              'This multilayer switch routes backbone traffic using OSPF Area 0.',
            ),
            t(
              'Die Multilayer-Switches verbinden VLANs und stellen mit HSRP ein redundantes Gateway bereit.',
              'Multilayer switches route between VLANs and provide a redundant gateway using HSRP.',
            ),
            t(
              'Access-Switches ordnen Endgeräte VLANs zu. Rapid PVST+ verhindert Schleifen pro VLAN.',
              'Access switches assign clients to VLANs. Rapid PVST+ prevents loops per VLAN.',
            ),
          ][i],
        ]),
      ),
      vlans: t(
        ['IT', 'Finanzen', 'Management', 'Personal', 'Vertrieb', 'Entwicklung'],
        [
          'IT',
          'Finance',
          'Management',
          'Human Resources',
          'Sales',
          'Engineering',
        ],
      ),
      notes: [
        t(
          'Je zwei Multilayer-Switches auf Core- und Distribution-Ebene. Die Access-Ebene ist über redundante Uplinks angebunden.',
          'Two multilayer switches each at the core and distribution layers. Redundant uplinks connect the access layer.',
        ),
        t(
          'IPv4-Subnetze pro VLAN, Inter-VLAN-Routing und HSRP für die Gateways. LACP bündelt Verbindungen in Layer-2- und Layer-3-EtherChannels. OSPF läuft in Area 0.',
          'IPv4 subnets per VLAN, inter-VLAN routing and HSRP for gateway redundancy. LACP bundles links in Layer 2 and Layer 3 EtherChannels. OSPF runs in Area 0.',
        ),
        t(
          'Redundante Pfade auf Layer 2 müssen auch bei einem Ausfall schleifenfrei bleiben.',
          'Redundant Layer 2 paths must remain loop-free during a link failure.',
        ),
        t(
          'VLAN-Zuordnung, Trunks und LACP-Mitglieder prüfen. Danach Rapid-PVST+-Portrollen, aktives HSRP-Gateway und OSPF-Nachbarn vergleichen.',
          'Check VLAN assignments, trunks and LACP members. Then compare Rapid PVST+ port roles, the active HSRP gateway and OSPF neighbours.',
        ),
        t(
          'Ein redundantes Gateway und ein schleifenfreier Layer-2-Pfad lösen unterschiedliche Probleme. Ich prüfe beide getrennt.',
          'Gateway redundancy and loop prevention address different problems. I check them independently.',
        ),
      ],
    },
  ];
}
