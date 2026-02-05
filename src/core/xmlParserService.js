export default function parseXmlData(xmlString) {
  try {
    const parser = new DOMParser()
    const xmlDoc = parser.parseFromString(xmlString, 'text/xml')

    const nodes = xmlDoc.getElementsByTagName('node')
    const newsArray = []

    for (let node of nodes) {
      const newsItem = {
        date: node.getElementsByTagName('date')[0]?.textContent,
        timestamp: node.getElementsByTagName('timestamp')[0]?.textContent,
        title: node.getElementsByTagName('title')[0]?.textContent,
        description: node.getElementsByTagName('description')[0]?.textContent,
        excerpt: node.getElementsByTagName('excerpt')[0]?.textContent,
        author: node.getElementsByTagName('author')[0]?.textContent,
        authorMail: node.getElementsByTagName('author_mail')[0]?.textContent,
        nid: node.getElementsByTagName('nid')[0]?.textContent,
        image: node.getElementsByTagName('image')[0]?.textContent,
        imageTitle: node.getElementsByTagName('image_title')[0]?.textContent,
      }
      newsArray.push(newsItem)
    }

    return newsArray
  } catch (error) {
    console.error('Error parsing XML:', error)
    return []
  }
}
